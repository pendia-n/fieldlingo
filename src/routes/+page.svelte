<script>
	import { page } from '$app/state';
	import { pushState } from '$app/navigation';
	import Plans from '#lib/Plans.svelte';
	import Security from '#lib/Security.svelte';
	let journalFirst=$state(false);
	let dashboard=$derived(user && atlas && ['/', '/journeys','/account','/atlas'].includes(page.url.pathname));
	let selected=$derived(atlas?.runs.filter(r=>r.active)??[]);
	async function drop(r){
		if(!confirm(atlas.access.plan==='free'&&!r.protected?'Remove this journey and reset its progress permanently?':'Remove this journey? Your progress will be saved.'))return;
		try{await api('deselect',{game:r.game,expectedRun:r.id});await reloadAtlas()}catch(e){error=e.message}
	}
	import World from '#lib/World.svelte';
	let initial = $state(null);
	let writingDirty = false;
	function canLeave() {
		return !writingDirty || confirm('Leave without saving your writing?');
	}
	async function removeStarter() {
		try {
			await api('deselect', { game: 'en_da' });
			await reloadAtlas();
		} catch (e) {
			error = e.message;
		}
	}
	let atlas = $state(null),
		replacement = $state(null);
	async function reloadAtlas() {
		try {
			atlas = await api('atlas');
		} catch {
			error = 'Could not refresh campaign access.';
		}
	}
	async function startCampaign(g, replace, selectOnly=false,journal=false) {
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
			initial = await api('activate', {
				game: g[0],
				selectOnly,
				replace: replace?.game,
				expectedRun: replace?.id
			});
			replacement=null;
			error='';
			if(selectOnly){await reloadAtlas();window.scrollTo(0,0);return}
			journalFirst=journal;
			active = g;
			if (location.pathname != '/journey/' + g[0]) pushState('/journey/' + g[0], {});
			status = 'Online';
			replacement = null;
			error = '';
			if (!localStorage.getItem('fl-muted')) audio.play().catch(() => {});
		} catch (e) {
			if (e.message.includes('Confirm the exact')) {replacement = g;setTimeout(()=>document.getElementById('replace')?.scrollIntoView(),0)}
			else error = e.message;
		} finally {
			busy = false;
		}
	}
	import { choices } from '../choices';
	function suggestions(node) {
		return { destroy: choices(node) };
	}
	import { onMount } from 'svelte';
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
	let audio, dialog;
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
			if (['/login', '/signup','/forgot-password'].includes(location.pathname)) location.assign('/journeys');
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
	async function leave() {
		if (!canLeave()) return;
		busy = true;
		try {
			await api('leave', { game: active[0] });
		} catch {
			error = 'Your session will unlock after 90 seconds.';
		}
		active = null;
		if (location.pathname !== '/atlas') pushState('/atlas', {});
		audio.pause();
		await reloadAtlas();
		busy = false;
	}
	function music() {
		if (audio.paused) {
			localStorage.removeItem('fl-muted');
			audio.play().catch(() => (error = 'Music unavailable'));
		} else {
			audio.pause();
			localStorage.setItem('fl-muted', '1');
		}
	}
	onMount(() => {
		audio.volume = volume;
		const handleBack = () => {
			if (active && location.pathname !== '/journey/' + active[0]) {
				if (!canLeave()) {
					pushState('/journey/' + active[0], {});
					return;
				}
				api('leave', { game: active[0] }).catch(() => {});
				active = null;
				audio.pause();
				reloadAtlas();
			} else if (!active && user) {
				const g = games.find((g) => location.pathname === '/journey/' + g[0]);
				if (g && atlas?.runs.some((r) => r.game === g[0] && r.active)) startCampaign(g);
			}
		};
		window.addEventListener('popstate', handleBack);
		api('me')
			.then((r) => (user = r.name))
			.catch(() => (error = 'Accounts unavailable. Please retry.'))
			.finally(() => {
				ready = true;
				reloadAtlas().then(() => {
					const wanted = games.find((g) => location.pathname === '/journey/' + g[0]);
					if (
						wanted &&
						user &&
						(atlas?.runs.some((r) => r.active && r.game === wanted[0]) ||
							atlas?.access.permanent.includes(wanted[0]))
					)
						startCampaign(wanted);
					else if (wanted && !user) open('login');
					if(!user&&['/account','/journeys'].includes(location.pathname))open('login');
					if (!user && ['/login', '/signup'].includes(location.pathname))
						open(location.pathname.slice(1));
				});
			});
		return () => window.removeEventListener('popstate', handleBack);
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
		<World game={active[0]} {initial} {api} {journalFirst} onDirty={(value) => (writingDirty = value)} />
	</div>
{:else}
	<main>
		<header>
			<img alt="" src="/fieldlingo.svg" />Fieldlingo
			<nav>
				{#if user}<a href="/account">{user} · Profile</a><button onclick={logout}>Sign out</button>{:else}
					<button disabled={!ready} onclick={() => open('login')}>Sign in</button><button
						class="ink"
						disabled={!ready}
						onclick={() => open('signup')}
					>
						Join free
					</button>{/if}
			</nav>
		</header>
		<aside
			style="margin:18px 0;padding:16px 20px;background:#244536;color:#fff4d8;border-radius:16px"
		>
			Keep a record of your discoveries.　<a
				style="color:inherit"
				href="https://neu.jothable.online"
			>
				Map ideas in Neu ↗
			</a>　<a style="color:inherit" href="https://jothable.online">Write on Jothable ↗</a>
		</aside>
		<div class="atlasTools">
			{#if user}<a href="/journeys">My journeys</a>{/if}
			<a href="/atlas">Atlas</a><a href="/plans">Plans &amp; pricing</a><a href="/guide">
				How to play
			</a>
			<div class="bar soundtrack"><small>Fieldlingo music</small>{@render controls()}</div>
		</div>
		{#if page.url.pathname==='/forgot-password'}
			<Security {api} {user}/>
		{:else if page.url.pathname !== '/plans'}
			{#if dashboard}
				<small>FIELDLINGO · {atlas.access.plan==='free'&&atlas.access.permanent.length?'PERMANENT':atlas.access.plan.toUpperCase()} {atlas.access.plan!=='free'&&atlas.access.permanent.length?' + PERMANENT':''}</small>
				<h1>{page.url.pathname==='/account'?'Your profile':'My journeys'}</h1>
				<p>{user} · {selected.length} active · {selected.reduce((sum,r)=>sum+r.passed,0)} cases solved · {selected.reduce((sum,r)=>sum+r.remaining,0)} attempts left across active pairs today</p>
				<p>{atlas.access.plan==='annual'?9:atlas.access.plan==='monthly'?7:4} selectable slots · {atlas.access.permanent.length} permanently owned · Daily reset 00:05 UTC+3</p>
				{#if page.url.pathname==='/account'}<Security {api} {user}/>{/if}
				<div class="grid">
				{#each selected as r}
					{@const g=games.find(x=>x[0]===r.game)}
					{@const total=atlas.totals[r.game]}
					<article class="journey">
					 <img src={'/'+r.game+'.jpg'} alt=""/>
					 <div><small>{g[1]} {atlas.access.permanent.includes(r.game)?'· Owned':''}</small>
					 <h3>{g[2]}</h3>
					 <progress value={r.passed} max={total}></progress>
					 <p>{r.passed}/{total} · {Math.floor(r.passed*100/total)}% · {r.finished?'Complete':'Round '+(r.round||1)+(r.rounds?' of '+r.rounds:'')}</p>
					 <p>{r.remaining}/{r.daily??(atlas.access.plan==='free'?3:5)} left today · {r.returning??0} to revisit</p>
					 <button class="ink" disabled={busy} onclick={()=>startCampaign(g)}>{r.passed?'Continue':'Start'}</button>
					 <button disabled={busy} onclick={()=>startCampaign(g,null,false,true)}>Journal</button>
					 {#if !atlas.access.permanent.includes(r.game)&&(r.game!=='en_da'||atlas.access.plan!=='free'||atlas.access.permanent.length)}
					  <button disabled={busy} onclick={()=>drop(r)}>Deselect</button>
					 {/if}</div>
					</article>
				{/each}
				</div>
			{/if}
			<section>
				<small>FIELD NOTES　/　01 — 10</small>
				{#if dashboard}<h2>Available journeys</h2>{:else}<h1>Choose your journey</h1>{/if}
				{#each games.filter((g) => page.url.pathname === '/journey/' + g[0]) as requested}
					<section class="direct">
						<strong>{requested[1]} · {requested[2]}</strong>
						<button disabled={!ready || busy} onclick={() => startCampaign(requested)}>
							{user
								? atlas?.runs.some((r) => r.active && r.game === requested[0])
									? 'Continue journey'
									: 'Select this pair'
								: 'Sign in to play'}
						</button>
					</section>
				{/each}
				<p>
					Ten language pairs. Solve clues on the trail, then visit the reading desk to write a
					message or decipher an inscription.
					{#if !user}Sign in to begin. Free includes English–Danish and three more pairs of your
						choice.
					{:else if atlas}
						{atlas.runs.filter((r) => r.active).length} active · {atlas.access.plan === 'free' &&
						!atlas.access.permanent.length
							? 'English–Danish is required on Free.'
							: ''}
						{#if (atlas.access.plan !== 'free' || atlas.access.permanent.length) && atlas.runs.some((r) => r.game === 'en_da' && r.active)}
							<button onclick={removeStarter}>Deselect English–Danish</button>{/if}
					{/if}
				</p>
			</section>
			{#if error && !auth}<p role="alert">{error}</p>{/if}
			{#if replacement}
				<section id="replace">
					<h2>Which campaign should {replacement[1]} replace?</h2>
					{#each atlas.runs.filter((r) => r.active && (r.game !== 'en_da' || atlas.access.plan !== 'free') && !atlas.access.permanent.includes(r.game)) as r}
						<button onclick={() => startCampaign(replacement, r,true)}>
							{games.find((x) => x[0] === r.game)[1]} · {r.passed} passed
						</button>
					{/each}
					<button onclick={() => (replacement = null)}>Cancel</button>
				</section>
			{/if}
			<div class="grid">
				{#each games.filter(g=>!dashboard||!selected.some(r=>r.game===g[0])) as game, i}
					<button class="card" disabled={!ready || busy} onclick={() => startCampaign(game,null,!!dashboard)}>
						<img src={'/' + game[0] + '.jpg'} alt="" /><small>
							{String(i + 1).padStart(2, '0')}　{game[1]}
						</small><strong>
							{game[2]} <span>↗</span>
						</strong>
						<span class="trail">
							{atlas?.totals?.[game[0]] ?? 15}
							{game[0] !== 'en_da' && atlas?.totals?.[game[0]] !== 555 ? 'clues + 555 workbook cases' : 'clues'} ·
							{#if user && atlas}
								{@const run = atlas.runs.find((r) => r.game === game[0])}
								{run?.active
									? run.passed + ' solved · ' + run.remaining + ' left today'
									: atlas.access.permanent.includes(game[0])
										? 'Owned · Play'
										: run?.passed?'Resume · '+run.passed+' solved':'+ Select pair'}
							{:else}Sign in to play{/if}
						</span>
					</button>
				{/each}
			</div>
		{/if}
		{#if page.url.pathname==='/plans'||(!user&&page.url.pathname==='/')}<Plans {games} {atlas} {user} {api} signin={() => open('login')} />{/if}
		<footer>
			Fieldlingo · Language adventures <a href="https://jothable.online">Jothable</a><a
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
		{#if auth==='login'}<p><a href="/forgot-password">Forgot password?</a></p>{#if page.url.searchParams.has('changed')}<p>Password changed. Sign in again.</p>{/if}{/if}
	</form>
</dialog>

<style>
	.journey{background:#fffcf3;border:1px solid #d6c6ab;border-radius:18px;overflow:hidden}
	.journey img{display:block;width:100%;aspect-ratio:1.9;object-fit:cover}
	.journey div{padding:16px}
	.journey h3{margin:8px 0;font:700 23px Georgia}
	.journey p{font-size:14px;line-height:1.4;margin:8px 0}
	.journey progress{accent-color:#27634c;width:100%;height:12px}
	.journey button{padding:9px;margin:2px;font-size:14px}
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
	.direct {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
		margin: 1rem 0;
	}
	.direct button {
		background: #214338;
		color: #fff;
		padding: 0.8rem 1rem;
		border-radius: 1rem;
		cursor: pointer;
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
