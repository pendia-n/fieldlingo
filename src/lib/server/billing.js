import Stripe from 'stripe';
import { plans } from '../plans.js';
import { pairs } from './progress.js';
import catalog from './catalog.json' with { type: 'json' };
const origin = 'https://fieldlingo.jothable.online';
const product = (id) => plans.find((p) => p.id === id && p.amount);
const stripe = (e) =>
	new Stripe(e.STRIPE_SECRET_KEY, { httpClient: Stripe.createFetchHttpClient() });
export const forSale = (e) =>
	!!(
		e.STRIPE_SECRET_KEY &&
		e.STRIPE_WEBHOOK_SECRET &&
		pairs.slice(1).every((g) => catalog.cases[g])
	);
export async function accessFor(db, name) {
	const { results } = await db
		.prepare(
			"SELECT product,selected,until,state,customer FROM field_licenses WHERE name=? AND state IN ('paid','active','trialing')"
		)
		.bind(name)
		.all();
	const active = results.filter((r) => r.until > Date.now()).sort((a, b) => b.until - a.until)[0];
	return {
		plan: active?.product || 'free',
		permanent: [
			...new Set(results.filter((r) => r.state === 'paid').flatMap((r) => JSON.parse(r.selected)))
		],
		portal: !!active
	};
}
export function selection(p, chosen) {
	if (p.interval) return [];
	if (
		!Array.isArray(chosen) ||
		new Set(chosen).size !== p.slots ||
		chosen.length !== p.slots ||
		chosen.some((x) => !pairs.slice(1).includes(x))
	)
		throw Error('Select distinct specialist pairs.');
	return chosen;
}
export async function checkout(e, name, b) {
	if (b.action !== 'portal' && !forSale(e))
		throw Error('Purchases are closed while campaigns are under review.');
	const api = stripe(e),
		db = e.DB;
	const existing = await db
		.prepare('SELECT customer FROM field_licenses WHERE name=? ORDER BY updated DESC LIMIT 1')
		.bind(name)
		.first();
	if (b.action === 'portal') {
		if (!existing) throw Error('No billing account.');
		return api.billingPortal.sessions.create({ customer: existing.customer, return_url: origin });
	}
	const p = product(b.product);
	if (!p) throw Error('Unknown product.');
	const chosen = selection(p, b.selected);
	const access = await accessFor(db, name);
	if ((p.interval && access.plan !== 'free') || chosen.some((g) => access.permanent.includes(g)))
		throw Error('You already own this access.');
	return api.checkout.sessions.create(checkoutParams(name, p, chosen, existing), {
		idempotencyKey: [name, p.id, ...chosen, Math.floor(Date.now() / 60000)].join('-')
	});
}
export function checkoutParams(name, p, chosen, existing) {
	const metadata = { app: 'fieldlingo', name, product: p.id, selected: chosen.join(',') };
	const price_data = {
		currency: 'usd',
		unit_amount: p.amount * 100,
		product_data: { name: 'Fieldlingo · ' + p.name }
	};
	if (p.interval) price_data.recurring = { interval: p.interval };
	return {
		mode: p.interval ? 'subscription' : 'payment',
		metadata,
		...(existing
			? { customer: existing.customer }
			: p.interval
				? {}
				: { customer_creation: 'always' }),
		...(p.interval ? { subscription_data: { metadata } } : { payment_intent_data: { metadata } }),
		success_url: origin + '/?purchase=return',
		cancel_url: origin + '/#plans',
		line_items: [{ quantity: 1, price_data }]
	};
}
export async function webhook(e, request) {
	if (!e.STRIPE_WEBHOOK_SECRET || !e.STRIPE_SECRET_KEY)
		return new Response('Not configured', { status: 503 });
	const api = stripe(e);
	let event;
	try {
		event = await api.webhooks.constructEventAsync(
			await request.text(),
			request.headers.get('stripe-signature') || '',
			e.STRIPE_WEBHOOK_SECRET,
			undefined,
			Stripe.createSubtleCryptoProvider()
		);
	} catch {
		return new Response('Invalid signature', { status: 400 });
	}
	const obj = event.data.object,
		meta = obj.metadata,
		ok = () => new Response('ok');
	if (meta?.app !== 'fieldlingo') return ok();
	const p = product(meta.product);
	if (!p || !meta.name) return ok();
	const selected = selection(p, meta.selected ? meta.selected.split(',') : []);
	let status,
		until = null;
	if (p.interval) {
		if (
			![
				'customer.subscription.created',
				'customer.subscription.updated',
				'customer.subscription.deleted'
			].includes(event.type)
		)
			return ok();
		const sub = await api.subscriptions.retrieve(obj.id);
		const item = sub.items.data[0];
		if (
			item.price.unit_amount !== p.amount * 100 ||
			item.price.currency !== 'usd' ||
			item.price.recurring.interval !== p.interval
		)
			return ok();
		status = sub.status;
		until = item.current_period_end * 1000;
	} else {
		if (
			!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(
				event.type
			) ||
			obj.payment_status !== 'paid' ||
			obj.mode !== 'payment' ||
			obj.amount_total !== p.amount * 100 ||
			obj.currency !== 'usd'
		)
			return ok();
		status = 'paid';
	}
	await e.DB.batch([
		e.DB.prepare(
			'INSERT INTO field_licenses VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(purchase) DO UPDATE SET state=excluded.state,until=excluded.until,updated=excluded.updated WHERE excluded.updated>=field_licenses.updated'
		).bind(
			obj.id,
			meta.name,
			p.id,
			JSON.stringify(selected),
			obj.customer,
			status,
			until,
			event.created
		),
		e.DB.prepare('INSERT OR IGNORE INTO field_events VALUES(?,?,NULL,?)').bind(
			event.id,
			event.type,
			event.created * 1000
		)
	]);
	return ok();
}
