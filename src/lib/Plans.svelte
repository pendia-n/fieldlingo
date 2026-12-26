<script>
	import { plans } from './plans.js';
	let { games, atlas, user, api, signin } = $props();
	let picked = $state([]),
		message = $state(''),
		working = $state(false);
	async function buy(plan) {
		if (!user) return signin();
		working = true;
		message = '';
		try {
			const r = await api(plan ? 'purchase' : 'portal', {
				product: plan?.id,
				selected: plan?.slots === 9 ? games.slice(1).map((g) => g[0]) : picked
			});
			location.assign(r.url);
		} catch (e) {
			message = e.message;
			working = false;
		}
	}
</script>

<section id="plans" aria-label="Plans">
	<small>FIELD ACCESS　/　USD</small>
	<h2>Plans &amp; pricing</h2>
	<p>
		Free includes English–Danish and three pairs you choose. Subscribers can replace English–Danish.
		Permanent bundles include English–Danish free alongside your chosen specialist pairs. Paid
		players can remove it and add it back.
		{#if atlas?.totals?.en_da === 222}
			English–Danish includes 222 AI-edited fictional clues.
		{:else}
			English–Danish includes 15 opening clues.
		{/if}
		Each specialist journey has 555 self-assessed investigations. Meet the checklist to advance the story.
		A missed case returns later. Workbook practice is separate and uses no attempts.
		{#if atlas && !atlas.forSale}Checkout is currently unavailable.{/if}
	</p>
	{#if user && atlas}<p>
			Current access · {atlas.access.plan === 'free' && atlas.access.permanent.length
				? 'Permanent bundle'
				: atlas.access.plan}
			{#if atlas?.access.permanent.length}
				· {atlas.access.permanent.length} permanent{/if}
			{#if atlas?.access.portal}<button onclick={() => buy(null)}>Manage subscription</button>{/if}
		</p>{/if}
	{#if atlas?.forSale}
		<details>
			<summary>Permanent purchases only · {picked.length} selected</summary>
			<p>Choose three or six pairs for checkout. The all-nine bundle includes every pair. Manage your active journeys in <a href="/journeys">My journeys</a>.</p>
		<fieldset>
			<legend>Choose permanent ownership</legend>
			{#each games.slice(1) as g}<label>
					<input type="checkbox" value={g[0]} bind:group={picked} />{g[1]}
				</label>{/each}
		</fieldset>
		</details>
	{/if}
	<div class="plans">
		{#each plans as plan}
			<article>
				<b>{plan.name}</b>
				<h3>
					${plan.amount}<span>
						{plan.interval ? ' / ' + plan.interval : plan.amount ? ' once' : ''}
					</span>
				</h3>
				<p>
					{plan.id === 'free'
						? '4 pairs including English–Danish'
						: plan.interval
							? plan.slots + ' pairs of your choice'
							: plan.slots + ' specialist pairs + English–Danish'}<br />{plan.daily} daily attempts per
					{plan.amount && !plan.interval ? 'purchased ' : ''}pair
				</p>
				{#if plan.amount && atlas?.forSale}<button disabled={working} onclick={() => {if(!plan.interval&&plan.slots!==9&&picked.length!==plan.slots){const picker=document.querySelector('#plans details');picker.open=true;picker.scrollIntoView();message='Select '+plan.slots+' pairs for this bundle.';return}buy(plan)}}>
						Choose {plan.name}
					</button>{/if}
			</article>
		{/each}
	</div>
	<p>
		Allowances reset at 00:05 UTC+3. A wrong answer uses one case. On Free, replacing a pair resets
		only that pair’s free progress. Paid progress is preserved. Permanent access still has a daily
		limit. All campaigns require an internet connection.
	</p>
	{#if message}<p role="alert">{message}</p>{/if}
</section>

<style>
	details{padding:16px;background:#fffaf0;border:1px solid #d6c6ab;border-radius:14px}
	summary{cursor:pointer;font-weight:bold}
	fieldset{border:0}
	section {
		margin: 54px auto 16px;
		padding: 32px 0;
		border-block: 1px solid #24403233;
	}
	small {
		color: #934521;
		font-weight: 700;
		letter-spacing: 1.5px;
	}
	h2 {
		font: bold clamp(28px, 4vw, 48px) Georgia;
		letter-spacing: -0.03em;
		margin: 10px 0;
	}
	.plans {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	article {
		padding: clamp(14px, 2vw, 26px);
		background: #fffdf4;
		border: 1px solid #dccfb6;
		border-radius: 16px;
	}
	h3 {
		margin: 12px 0 0;
		font: bold 32px Georgia;
	}
	span,
	p {
		font: 15px/1.6 system-ui;
		color: #495f55;
	}
	article p {
		margin-bottom: 0;
	}
	button {
		background: #193e35;
		color: white;
		border: 0;
		border-radius: 24px;
		padding: 11px 20px;
		cursor: pointer;
	}
	label {
		display: inline-block;
		margin: 8px;
	}
	fieldset {
		margin-bottom: 18px;
	}
	@media (max-width: 720px) {
		.plans {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		article p {
			font-size: 13px;
		}
	}
	@media (max-width: 380px) {
		.plans {
			grid-template-columns: 1fr;
		}
	}
</style>
