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
	<h2>{atlas?.forSale ? 'Choose your plan' : 'Planned campaign pricing'}</h2>
	<p>
		{atlas?.forSale
			? 'Plans apply to the nine specialist campaigns.'
			: 'All ten demos are free. Full campaigns are under review and purchases are closed.'} English–Danish
		stays free, outside your specialist slots.
	</p>
	{#if user}<p>
			Current access · {atlas?.access.plan || 'free'}
			{#if atlas?.access.permanent.length}
				· {atlas.access.permanent.length} permanent{/if}
			{#if atlas?.access.portal}<button onclick={() => buy(null)}>Manage subscription</button>{/if}
		</p>{/if}
	{#if atlas?.forSale}
		<fieldset>
			<legend>For a permanent bundle, choose three or six pairs, or unlock all nine below.</legend>
			{#each games.slice(1) as g}<label>
					<input type="checkbox" value={g[0]} bind:group={picked} />{g[1]}
				</label>{/each}
		</fieldset>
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
				<p>{plan.slots} specialist pairs<br />{plan.daily} new cases per pair daily</p>
				{#if plan.amount && atlas?.forSale}<button disabled={working} onclick={() => buy(plan)}>
						Choose {plan.name}
					</button>{/if}
			</article>
		{/each}
	</div>
	<p>
		Allowances reset at 00:00 UTC. A wrong answer uses one case. On Free, replacing a pair resets
		only that pair’s free progress. Paid progress is preserved. Permanent access still has a daily
		limit. All campaigns require an internet connection.
	</p>
	{#if message}<p role="alert">{message}</p>{/if}
</section>

<style>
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
