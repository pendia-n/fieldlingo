<script>
	let { task, submit, busy, personal = false } = $props();
	let records = $state(Array.from({ length: task.requiredRecords || 0 }, () => ({})));
	let response = $state('');
	let comparing = $state(false);
</script>

{#if task.prompt}<p>{task.prompt}</p>{/if}
{#if task.brief}<p>{task.brief}</p>{/if}
{#each task.sources || [] as link, i}
	<a href={link} target="_blank" rel="noopener noreferrer">Read source {i + 1} ↗</a>
{/each}
<form
	onsubmit={(e) => {
		e.preventDefault();
		if (task.independent) {
			comparing = true;
			return;
		}
		submit({ records: $state.snapshot(records), response });
	}}
>
	{#each records as _, i}
		<fieldset>
			<legend>Record {i + 1} of {records.length}</legend>
			{#each task.fields as field}
				<label>
					{field}<input required maxlength="600" dir="auto" bind:value={records[i][field]} />
				</label>
			{/each}
		</fieldset>
	{/each}
	<label>
		{records.length > 1
			? 'Compare your findings. Where does the comparison stop?'
			: 'What does the evidence support?'}<textarea
			required
			dir="auto"
			maxlength="5000"
			bind:value={response}></textarea>
	</label>
	{#if task.independent}
		{#if !comparing}
			<button disabled={busy}>Compare my finding</button>
		{:else}
			<p>Check your finding against every point. Either choice uses one attempt.</p>
			<ul>
				{#each task.rubric as criterion}<li>{criterion}</li>{/each}
			</ul>
			{#each [true, false] as metCriteria}
				<button
					type="button"
					disabled={busy}
					onclick={(e) => {
						if (e.currentTarget.form.reportValidity())
							submit({ records: $state.snapshot(records), response, metCriteria });
					}}
				>
					{metCriteria ? 'Meets all points · advance' : 'Needs work · return later'}
				</button>
			{/each}
		{/if}
	{:else if personal}
		<p>Save your own finding and compare it with the checklist. This exercise is ungraded.</p>
		<button disabled={busy}>Save finding</button>
	{:else}
		<p>
			Use permitted material only. Submission uses one daily case. Your finding is reviewed before
			it earns credit.
		</p>
		<button disabled={busy}>Submit for review</button>
	{/if}
</form>

<style>
	label,
	legend {
		font: 650 14px/1.5 system-ui;
		color: #533821;
		display: block;
		margin: 8px 0;
	}
	label::first-letter {
		text-transform: uppercase;
	}
	fieldset {
		margin: 12px 0;
		border: 1px solid #cfa86a;
		border-radius: 12px;
		min-width: 0;
	}
	input,
	textarea {
		display: block;
		width: 100%;
		border: 1px solid #987a5a;
		border-radius: 8px;
		box-sizing: border-box;
		font: 16px/1.4 Georgia;
		padding: 9px;
		color: #332719;
		background: #fffdf4;
	}
	textarea {
		min-height: 110px;
	}
	a {
		margin-right: 12px;
		color: #225845;
	}
	button {
		background: #25513e;
		border: 0;
		border-radius: 10px;
		padding: 12px;
		color: white;
		font: 700 16px Georgia;
		cursor: pointer;
	}
	p {
		font-size: 16px;
	}
</style>
