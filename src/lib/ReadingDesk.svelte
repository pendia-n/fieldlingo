<script lang="ts">
	import { onMount } from 'svelte';
	import { readings, isHistorical, practiceStage } from './reading/index.js';
	type Saved = { text: string; revision: number };
	let { api, game, back, start = 0, onDirty } = $props();
	const tasks = $derived(readings[game]);
	let index = $state(0),
		saved = $state<Record<string, Saved>>({}),
		drafts = $state<Record<string, string>>({}),
		busy = $state(true),
		loaded = $state(false),
		notice = $state('Opening your writing desk…'),
		checking = $state(false);
	const selected = $derived(tasks[index]);
	const dirty = $derived(Object.keys(drafts).some((k) => drafts[k] !== (saved[k]?.text ?? '')));
	const key = $derived('reading-' + index);
	$effect(() => {
		onDirty(dirty);
		return () => onDirty(false);
	});
	function select(i: number) {
		index = i;
		checking = false;
		notice = '';
	}
	async function load() {
		busy = true;
		try {
			const data: { notes: (Saved & { exercise: string })[] } = await api('writing', { game });
			saved = Object.fromEntries(data.notes.map((r) => [r.exercise, r]));
			drafts = Object.fromEntries(data.notes.map((r) => [r.exercise, r.text]));
			loaded = true;
			notice = '';
		} catch (e) {
			notice = e instanceof Error ? e.message : 'Could not open your notebook.';
		} finally {
			busy = false;
		}
	}
	onMount(() => {
		index = start % tasks.length;
		void load();
	});
	async function save() {
		busy = true;
		try {
			for (const [exercise, text] of Object.entries(drafts)) {
				if (text === (saved[exercise]?.text ?? '')) continue;
				const { revision } = await api('saveWriting', {
					game,
					exercise,
					text,
					revision: saved[exercise]?.revision || 0
				});
				saved[exercise] = { text, revision };
			}
			notice = 'Saved to your private notebook.';
		} catch (e) {
			notice = e instanceof Error ? e.message : 'Could not save your work.';
		} finally {
			busy = false;
		}
	}
	function leave() {
		if (!dirty || confirm('Leave without saving your writing?')) back();
	}
</script>

<svelte:window
	onbeforeunload={(e) => {
		if (dirty) {
			e.preventDefault();
			e.returnValue = true;
		}
	}}
/>
<div class="reading">
	<button class="back" onclick={leave} disabled={busy}>← Back</button>
	<h2>Reading desk</h2>
	<p>Optional practice · No daily cases used</p>
	<select
		aria-label="Choose reading"
		disabled={busy}
		value={index}
		onchange={(e) => select(Number(e.currentTarget.value))}
	>
		{#each tasks as item, i}<option value={i}>
				{saved['reading-' + i]?.text ? '✓ ' : ''}{i + 1} · {item.lang} · {item.label}
			</option>{/each}
	</select>
	<h3>{selected.lang} · {practiceStage(game, index)}</h3>
	<a href={selected.url} target="_blank" rel="noopener noreferrer">{selected.label} ↗</a>
	<p><b>Read</b> {selected.read}</p>
	<p><b>Write</b> {selected.write}</p>
	{#if loaded}
		<textarea
			dir="auto"
			aria-label="Private writing"
			placeholder="Write from memory, then compare with the source."
			maxlength="2000"
			disabled={busy}
			bind:value={drafts[key]}
			oninput={() => (notice = '')}></textarea>
		<button class="save" disabled={busy || !dirty} onclick={save}>
			{busy ? 'Saving…' : 'Save writing'}
		</button>
		<button onclick={() => (checking = !checking)} aria-expanded={checking}>
			{checking ? 'Hide check' : 'Check your work'}
		</button>
		{#if checking}<p class="prompt">{selected.check}</p>
			<p>
				<b>Second draft</b>
				{isHistorical(game, index)
					? 'Close the source. Reconstruct the reading, mark any uncertain signs, then reopen it and correct your copy. Separate the visible text from your interpretation.'
					: 'Imagine your reader misunderstood one detail. Write their question and your reply, then revise the original so the answer is clear.'}
			</p>{/if}
	{:else if !busy}<button onclick={load}>Reload notebook</button>{/if}
	<p role="status">{notice || (dirty ? 'Unsaved writing' : '')}</p>
	<button disabled={busy} onclick={() => select((index + 1) % tasks.length)}>Next reading →</button>
</div>

<style>
	.reading {
		font: 16px/1.45 Georgia;
		color: #372818;
	}
	.back {
		float: right;
	}
	h2,
	h3,
	p {
		margin: 8px 0;
	}
	h3,
	a {
		color: #1f5644;
	}
	a {
		font-weight: bold;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	select,
	textarea {
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
		font: 16px/1.35 Georgia;
		border: 1px solid #aa8150;
		background: #fffdf5;
		border-radius: 10px;
		padding: 10px;
		color: #36281c;
	}
	textarea {
		min-height: 110px;
	}
	button {
		color: #39291f;
		background: #ffe4a6;
		padding: 10px;
		margin: 3px;
		border: 1px solid #896239;
		border-radius: 11px;
		cursor: pointer;
		font: 700 15px Georgia;
	}
	.save {
		background: #21543f;
		color: white;
	}
	button:disabled {
		opacity: 0.55;
	}
	b {
		color: #8b4123;
	}
	.prompt {
		background: #e2ebcc;
		padding: 10px;
		border-radius: 10px;
	}
	[role='status'] {
		font-size: 14px;
		color: #74391f;
	}
</style>
