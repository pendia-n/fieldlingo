<script>
	import Plans from '#lib/Plans.svelte';
	let atlas = $state(null),
		campaign = $state(false),
		replacement = $state(null);
	let progress = $state({});
	async function readProgress() {
		const local = {};
		const who = user;
		if (who) {
			const { summaries } = await api('summaries', { name: who });
			if (user === who) progress = summaries;
		} else {
			for (const [id] of games) {
				try {
					const item = JSON.parse(localStorage.getItem('fl:~:' + id));
					if (item) local[id] = { solved: item.done.length, chapter: item.ch + 1 };
				} catch {
					/* Empty or unavailable local storage. */
				}
			}
			progress = local;
		}
	}
	async function reloadAtlas() {
		try {
			atlas = await api('atlas');
			await readProgress();
		} catch {
			error = 'Could not refresh campaign access.';
		}
	}
	async function startCampaign(g, replace) {
		if (!user) return open('login');
		if (busy) return;
		busy = true;
		try {
			if (
				replace &&
				!confirm(
					'Replace ' +
						games.find((x) => x[0] === replace.game)[1] +
						' (' +
						replace.passed +
						' cases passed)? ' +
						(atlas.access.plan === 'free' && !replace.protected
							? 'This permanently resets this free campaign.'
							: 'Your saved campaign is preserved.')
				)
			)
				return;
			await api('activate', { game: g[0], replace: replace?.game, expectedRun: replace?.id });
			campaign = true;
			active = g;
			status = 'Online';
			replacement = null;
			error = '';
			if (!localStorage.getItem('fl-muted')) audio.play().catch(() => {});
		} catch (e) {
			if (e.message.includes('Confirm the exact')) replacement = g;
			else error = e.message;
		} finally {
			busy = false;
		}
	}
	function loaded() {
		if (campaign && frame?.contentDocument) {
			const script = frame.contentDocument.createElement('script');
			script.src = '/campaign.js';
			frame.contentDocument.body.append(script);
		}
		frame?.focus();
	}

	import { choices } from '../choices';
	function suggestions(node) {
		return { destroy: choices(node) };
	}
	import { onMount, tick } from 'svelte';
	import { valid, strength } from '#lib/rules';
	const games = [
		['en_da', 'English · Danish', 'The Missing Page'],
		['we_ir', 'Welsh · Irish', 'The Glas Trail'],
		['he_la', 'Hebrew · Ladino', 'The Printer’s Window'],
		['ic_on', 'Icelandic · Old Norse', 'The Winter Beacon'],
		['ak_su', 'Akkadian · Sumerian', 'The Clay Courier'],
		['ca_ba', 'Catalan · Basque', 'The Bell Pass'],
		['es_na', 'Esperanto · Diné Bizaad', 'Postcards of Rain'],
		['fa_op', 'Farsi · Old Persian', 'The Stone Garden'],
		['de_co', 'Demotic · Coptic', 'The Reed Case'],
		['at_ko', 'Attic · Koine Greek', 'The Salt Dispatch']
	];
	let user = $state(''),
		ready = $state(false),
		active = $state(null),
		auth = $state(''),
		name = $state(''),
		pwd = $state(''),
		availability = $state(''),
		error = $state(''),
		busy = $state(false),
		status = $state(''),
		playing = $state(false),
		volume = $state(0.32),
		speed = $state(1);
	let audio,
		frame = $state(),
		dialog,
		queue = Promise.resolve(),
		pending,
		timer;
	let clean = $derived(name.trim().toLowerCase()),
		score = $derived(strength(pwd));
	async function api(action, data = {}) {
		const response = await fetch('/api', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ action, ...data }),
			keepalive: true
		});
		const result = await response.json();
		if (!response.ok) throw Error(result.error || 'Please try again.');
		return result;
	}
	$effect(() => {
		const value = clean;
		availability = '';
		if (!auth || !valid(value)) return;
		let live = true;
		availability = 'Checking…';
		const delay = setTimeout(async () => {
			try {
				let r = await api('available', { name: value });
				if (live) availability = r.available ? 'Available' : 'Taken';
			} catch {
				if (live) availability = 'Check unavailable';
			}
		}, 400);
		return () => {
			live = false;
			clearTimeout(delay);
		};
	});
	function open(mode) {
		error = '';
		auth = mode;
		pwd = '';
		dialog.showModal();
	}
	async function account(e) {
		e.preventDefault();
		busy = true;
		error = '';
		try {
			const r = await api(auth, { name: clean, password: pwd });
			user = r.name;
			await reloadAtlas();
			dialog.close();
			pwd = '';
			auth = '';
		} catch (e) {
			error = e.message;
		} finally {
			busy = false;
		}
	}
	async function logout() {
		try {
			await api('logout');
			user = '';
			atlas = null;
			replacement = null;
			await reloadAtlas();
			name = '';
		} catch (e) {
			error = e.message;
		}
	}
	function flush() {
		clearTimeout(timer);
		if (!pending) return queue;
		const item = pending;
		pending = null;
		queue = queue
			.then(() => api('save', item))
			.then(() => {
				if (!pending) status = 'Saved';
			})
			.catch(() => {
				status = 'Local save only';
				if (!pending) pending = item;
			});
		return queue;
	}
	function receive(e) {
		if (
			busy ||
			campaign ||
			!active ||
			e.origin !== location.origin ||
			e.source !== frame?.contentWindow ||
			e.data?.game !== active[0] ||
			!user
		)
			return;
		pending = { name: user, game: active[0], state: e.data.state };
		status = 'Saving…';
		clearTimeout(timer);
		timer = setTimeout(flush, 650);
	}
	async function launch(g) {
		if (busy || !ready) return;
		error = '';
		busy = true;
		status = 'Guest';
		if (!localStorage.getItem('fl-muted')) audio.play().catch(() => {});
		try {
			if (user) {
				const data = await api('load', { name: user, game: g[0] });
				if (data.state) localStorage.setItem('fl:' + user + ':' + g[0], data.state);
				status = 'Saved';
			}
			active = g;
			await tick();
			frame?.focus();
		} catch (e) {
			error = e.message;
			audio.pause();
		} finally {
			busy = false;
		}
	}
	async function leave() {
		if (campaign) {
			try {
				await api('leave', { game: active[0] });
			} catch {
				error = 'Session will unlock after 90 seconds.';
			}
			active = null;
			campaign = false;
			await reloadAtlas();
			return;
		}
		busy = true;
		if (user) {
			const game = active[0];
			frame.contentWindow?.save?.();
			const state = localStorage.getItem('fl:' + user + ':' + game);
			if (state) pending = { game, name: user, state };
		}
		await flush();
		if (pending) {
			error = 'Still offline. Your progress is on this device. Try leaving again to sync.';
			busy = false;
			return;
		}
		active = null;
		await reloadAtlas();
		busy = false;
		error = '';
	}
	function music() {
		if (audio.paused) {
			localStorage.removeItem('fl-muted');
			audio.play().catch(() => (error = 'Music unavailable'));
		} else {
			audio.pause();
			localStorage.setItem('fl-muted', '1');
		}
		frame?.focus();
	}
	onMount(() => {
		audio.volume = volume;
		api('me')
			.then((r) => (user = r.name))
			.catch(() => (error = 'Accounts unavailable. Guest play is still available.'))
			.finally(() => {
				ready = true;
				reloadAtlas();
			});
		window.addEventListener('message', receive);
		window.addEventListener('pagehide', flush);
		return () => {
			window.removeEventListener('message', receive);
			window.removeEventListener('pagehide', flush);
		};
	});
</script>

<svelte:head><title>Fieldlingo · Language adventures</title></svelte:head>
<audio
	bind:this={audio}
	src="/theme.mp3"
	preload="none"
	loop
	onplay={() => (playing = true)}
	onpause={() => (playing = false)}
></audio>
{#snippet controls()}
	<button onclick={music}>{playing ? 'Ⅱ Pause' : '♫ Play'}</button>
	<input
		aria-label="Volume"
		type="range"
		min="0"
		max="1"
		step=".01"
		bind:value={volume}
		oninput={(e) => (audio.volume = +e.currentTarget.value)}
	/>
	<select
		aria-label="Speed"
		bind:value={speed}
		onchange={(e) => {
			audio.playbackRate = +e.currentTarget.value;
			frame?.focus();
		}}
	>
		{#each [0.5, 0.8, 1, 1.2, 1.5] as v}<option value={v}>{v}×</option>{/each}
	</select>{/snippet}
{#if active}
	<div class="stage">
		<div class="bar">
			<button onclick={leave} disabled={busy}>← Atlas</button><b>{active[1]}</b><small>
				{status}
			</small>
			{@render controls()}
		</div>
		{#if error}<div role="alert">{error}</div>{/if}
		<iframe
			bind:this={frame}
			title={active[2]}
			src={'/' + active[0] + '?' + (campaign ? '~campaign' : user || '~')}
			onload={loaded}
		></iframe>
	</div>
{:else}
	<main>
		<header>
			<img alt="" src="/fieldlingo.svg" />Fieldlingo
			<nav>
				{#if user}<span>{user}</span><button onclick={logout}>Sign out</button>{:else}
					<button disabled={!ready} onclick={() => open('login')}>Sign in</button><button
						class="ink"
						disabled={!ready}
						onclick={() => open('signup')}
					>
						Join free
					</button>{/if}
			</nav>
		</header>
		<div class="atlasTools">
			<a href="#plans">Plans &amp; pricing ↓</a>
			<div class="bar soundtrack"><small>Fieldlingo music</small>{@render controls()}</div>
		</div>
		<section>
			<small>FIELD NOTES　/　01 — 10</small>
			<h1>Choose your journey</h1>
			<p>
				Ten language pairs. Explore three opening chapters in each demo. {user
					? 'Your discoveries travel with you.'
					: 'Play as a guest on this device or sign in for separate cloud saves.'}
			</p>
		</section>
		{#if error && !auth}<p role="alert">{error}</p>{/if}
		{#if replacement}
			<section>
				<h2>Which campaign should {replacement[1]} replace?</h2>
				{#each atlas.runs.filter((r) => r.active && r.game !== 'en_da' && !atlas.access.permanent.includes(r.game)) as r}
					<button onclick={() => startCampaign(replacement, r)}>
						{games.find((x) => x[0] === r.game)[1]} · {r.passed} passed
					</button>
				{/each}
				<button onclick={() => (replacement = null)}>Cancel</button>
			</section>
		{/if}
		{#if atlas?.ready.length}
			<section>
				<h2>Full campaigns</h2>
				{#each games.filter((g) => atlas.ready.includes(g[0])) as g}
					{@const r = atlas.runs.find((x) => x.game === g[0])}
					<button class="ink" disabled={busy} onclick={() => startCampaign(g)}>
						{g[1]} · {r ? r.passed + ' solved · ' + r.remaining + ' left today' : 'Start'}
					</button>
				{/each}
			</section>
		{/if}
		<div class="grid">
			{#each games as game, i}
				<button class="card" disabled={!ready || busy} onclick={() => launch(game)}>
					<img src={'/' + game[0] + '.jpg'} alt="" /><small>
						{String(i + 1).padStart(2, '0')}　{game[1]}
					</small><strong>
						{game[2]} <span>↗</span>
					</strong>
					{#if progress[game[0]]}
						{@const row = progress[game[0]]}
						<span class="trail">
							{row.solved === 15
								? 'Completed · Revisit'
								: 'Chapter ' + row.chapter + ' · ' + row.solved + '/15 clues'}
						</span>
					{/if}
				</button>
			{/each}
		</div>
		<Plans {games} {atlas} {user} {api} signin={() => open('login')} />
		<footer>
			Fieldlingo · RPG demos <a href="https://jothable.online">Jothable</a><a
				href="https://neu.jothable.online"
			>
				Neu
			</a>
		</footer>
	</main>
{/if}
<dialog
	bind:this={dialog}
	onclose={() => {
		auth = '';
		pwd = '';
		error = '';
	}}
>
	<form onsubmit={account}>
		<button type="button" class="close" aria-label="Close" onclick={() => dialog.close()}>×</button>
		{#if auth === 'login'}<div use:suggestions></div>{/if}
		<h2>{auth === 'signup' ? 'Join Fieldlingo' : 'Welcome back'}</h2>
		<label>
			Username<input
				required
				maxlength="24"
				autocomplete="username"
				autocapitalize="none"
				bind:value={name}
			/>
		</label>
		{#if auth === 'signup'}<p>
				Signing up creates accounts on Fieldlingo, Neu and Jothable with the same username and
				password. Paid plans are separate.
			</p>{:else}<p aria-live="polite">
				{availability === 'Taken'
					? 'Username registered'
					: availability === 'Available'
						? 'Username not found'
						: availability}
			</p>{/if}
		{#if auth === 'signup'}<p aria-live="polite">
				{valid(clean) ? availability : '3–24 letters, numbers or underscores'}
			</p>{/if}
		<label>
			Password<input
				required
				type="password"
				maxlength="128"
				autocomplete={auth === 'signup' ? 'new-password' : 'current-password'}
				bind:value={pwd}
			/>
		</label>
		{#if auth === 'signup'}<meter min="0" max="2" value={score}></meter>
			<p aria-live="polite">
				{[
					'Use 6+ characters including a digit (max 72 bytes).',
					'Meets minimum · a longer password is safer.',
					'Longer password'
				][score]}
			</p>{/if}
		{#if error}<p role="alert">{error}</p>{/if}
		<button
			class="ink"
			disabled={busy ||
				!valid(clean) ||
				!pwd ||
				(auth === 'signup' && (!score || availability !== 'Available'))}
		>
			{auth === 'signup' ? 'Create account' : 'Sign in'}
		</button>
	</form>
</dialog>

<style>
	:global(body) {
		margin: 0;
		background: #f8f2e3;
		color: #233f37;
		font: 16px system-ui;
	}
	main {
		width: min(1220px, 91%);
		margin: auto;
	}
	header,
	nav,
	footer,
	.bar {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	header {
		height: 82px;
		border-bottom: 1px solid #24403233;
		font: bold 29px Georgia;
		letter-spacing: -1px;
	}
	header img {
		width: 42px;
	}
	nav {
		margin-left: auto;
		font: 14px system-ui;
		letter-spacing: 0;
	}
	button,
	select {
		cursor: pointer;
		background: transparent;
		color: inherit;
		border: 0;
		font: 600 14px system-ui;
		padding: 10px 14px;
		border-radius: 22px;
	}
	button:disabled {
		opacity: 0.6;
		cursor: wait;
	}
	.ink,
	.bar {
		background: #193e35;
		color: #fff4d6;
	}
	section {
		margin: 48px 0 32px;
	}
	small {
		font: bold 12px system-ui;
		letter-spacing: 1px;
		color: #865032;
	}
	h1,
	h2 {
		font: normal clamp(40px, 6vw, 76px)/1 Georgia;
		margin: 12px 0;
		letter-spacing: -0.04em;
	}
	p {
		line-height: 1.55;
		color: #57695d;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 22px;
	}
	.card {
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		align-items: stretch;
		min-width: 0;
		border-radius: 18px 18px 8px 8px;
		overflow: hidden;
		padding: 0 0 18px;
		text-align: left;
		background: #fffdf4;
		box-shadow:
			0 2px 0 #c9b797,
			0 6px 21px #352a1110;
		transition: 0.18s;
	}
	.trail {
		margin: 12px 15px 0;
		color: #7d4525;
		font: 600 13px system-ui;
	}
	@media (prefers-reduced-motion: reduce) {
		.card:hover {
			transform: none !important;
		}
		.card {
			transition: none !important;
		}
	}
	.card:hover {
		transform: translateY(-4px);
	}
	.card img {
		flex: none;
		width: 100%;
		display: block;
		aspect-ratio: 1.56;
		object-fit: cover;
	}
	.card small,
	strong {
		display: block;
		margin: 16px 15px 0;
	}
	.card small {
		letter-spacing: 0.25px;
	}
	strong {
		display: flex;
		justify-content: space-between;
		gap: 6px;
		font: bold 21px Georgia;
		margin-top: 8px;
	}
	strong span {
		flex: none;
		color: #9e552f;
	}
	footer {
		padding: 35px 0;
		font-size: 13px;
		flex-wrap: wrap;
	}
	a {
		color: inherit;
	}
	footer a:first-child {
		margin-left: auto;
	}
	dialog {
		background: #fffaf0;
		color: inherit;
		border: 0;
		border-radius: 20px;
		padding: 26px;
		width: min(78vw, 350px);
	}
	dialog::backdrop {
		background: #142c28ad;
	}
	h2 {
		font-size: 35px;
		margin: 12px 0 24px;
	}
	.close {
		position: absolute;
		right: 5px;
		top: 3px;
		font-size: 22px;
	}
	label,
	form p {
		font-size: 14px;
	}
	form input,
	meter {
		display: block;
		width: 100%;
		box-sizing: border-box;
	}
	form input {
		border: 1px solid #aaa28b;
		border-radius: 10px;
		padding: 12px;
		font-size: 16px;
		margin: 6px 0 12px;
	}
	form .ink {
		width: 100%;
	}
	[role='alert'] {
		color: #a53824;
		background: #fff3dd;
		padding: 8px;
	}
	.stage {
		display: flex;
		flex-direction: column;
		height: 100dvh;
	}
	.bar {
		min-height: 44px;
		padding: 0 12px;
	}
	.bar small {
		color: #ffdc91;
		margin-right: auto;
	}
	.bar input {
		width: 92px;
		accent-color: #ffc458;
	}
	.bar option {
		color: #172924;
	}
	iframe {
		flex: 1;
		width: 100%;
		min-height: 0;
		border: none;
	}
	@media (max-width: 1050px) {
		.grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
	@media (max-width: 760px) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 15px;
		}
		.bar b {
			display: none;
		}
		.bar {
			gap: 4px;
			padding: 0 5px;
		}
		.bar button,
		.bar select {
			padding: 6px;
			font-size: 12px;
		}
		.bar input {
			width: 60px;
		}
		.bar small {
			font-size: 10px;
			letter-spacing: 0;
		}
		header {
			font-size: 23px;
			gap: 6px;
			height: 66px;
		}
		header img {
			width: 30px;
		}
		nav {
			gap: 0;
		}
		nav button {
			padding: 8px;
			font-size: 12px;
		}
		nav span {
			max-width: 70px;
			overflow: hidden;
		}
		section {
			margin: 32px 0 22px;
		}
	}
	@media (max-width: 540px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.card img {
			aspect-ratio: 2;
		}
		.card strong {
			font-size: 24px;
		}
	}
	.atlasTools {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 12px;
	}
	.atlasTools a {
		font: 600 14px system-ui;
		margin-top: 14px;
	}
	.soundtrack {
		margin: 14px 0 0 auto;
		border-radius: 28px;
		width: fit-content;
		max-width: 100%;
		flex-wrap: wrap;
		justify-content: center;
	}
	@media (max-width: 600px) {
		.soundtrack {
			margin: auto;
			margin-top: 12px;
			gap: 6px;
		}
	}
</style>
