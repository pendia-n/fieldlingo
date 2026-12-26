<script lang="ts">
	let { item, back } = $props();
	let guess = $state(''),
		show = $state(false),
		result = $state('');
	const clean = (s: string) => s.normalize('NFC').trim().replace(/\s+/gu, ' ').toLowerCase();
</script>

<h2>Recall a discovery</h2>
<p>Round {item.round + 1} · No case credit or daily cost</p>
<p dir="auto">{item.question}</p>
{#if item.evidence}<p dir="auto">{item.evidence}</p>{/if}
<form
	onsubmit={(e) => {
		e.preventDefault();
		result = !item.solution
			? 'Compare your response with the evidence.'
			: clean(guess) === clean(item.solution)
				? 'Matches the saved wording.'
				: 'Compare your spelling with the saved wording. Other wording may also be valid.';
		show = true;
	}}
>
	<textarea
		dir="auto"
		required
		maxlength="2000"
		aria-label="Answer from memory"
		placeholder="Write without looking at the choices."
		bind:value={guess}></textarea>
	<button>Compare</button><button type="button" onclick={back}>Journal</button>
</form>
{#if show}
	<p>{result}</p>
	{#if item.solution}<b dir="auto">{item.solution}</b>{/if}
	<p>{item.why}</p>
	{#if item.transfer}<p>{item.transfer}</p>{/if}
	<button
		onclick={() => {
			show = false;
			guess = '';
		}}
	>
		Practise again
	</button>
{/if}

<style>
	textarea {
		box-sizing: border-box;
		width: 100%;
		border: 1px solid #967856;
		border-radius: 10px;
		color: #322619;
		background: #fffdf3;
		font: 16px Georgia;
		min-height: 90px;
		padding: 10px;
	}
	button {
		background: #ffe5a7;
		border: 1px solid #693e23;
		color: #332212;
		border-radius: 10px;
		padding: 12px;
		cursor: pointer;
		margin: 4px;
		font: 700 16px Georgia;
	}
</style>
