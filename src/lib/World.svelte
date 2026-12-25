<script>
	import { onMount } from 'svelte';
	let { game, initial, api } = $props();
	const modules = import.meta.glob('./art/*.js');
	let state = $derived(snapshot ?? initial),
		snapshot = $state(null),
		task = $derived(state.task),
		cv,
		art,
		view,
		marker,
		room = -1,
		portrait = $state(''),
		panel = $state(''),
		near = $state(false),
		busy = $state(false),
		hint = $state(false),
		error = $state(''),
		text = $state(''),
		joy = $state([0, 0]),
		auto = $state(false),
		walking = $state(false);
	const player = { x: 0, z: 0, chests: [] },
		physics = { player, objects: [], path: [], face: 1, dz: 1, phase: 0, moving: false },
		keys = new Set();
	let heading = [0, 1];
	function place() {
		const n = task?.scene?.room ?? Math.min(2, Math.floor(state.passed / 5));
		if (n !== room) {
			room = n;
			view.scene(n);
			player.x = player.z = 0;
			portrait = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(art.portrait(n));
			panel = task ? 'intro' : 'book';
		}
		marker = {
			id: 'desk',
			role: 'station',
			value: task?.index % 5 || 0,
			x: (task?.index % 2 ? 1 : -1) * 1.25,
			z: 5 + (task?.index % 5 || 0) * 3.65,
			scale: 1,
			height: 88,
			name: task?.location || 'Journal'
		};
		const scenery = physics.objects.filter((o) => !o.role);
		physics.objects.splice(0, physics.objects.length, ...scenery);
		physics.objects.push(
			{
				id: 'npc',
				role: 'lead',
				x: -1,
				z: 2.9,
				scale: 1,
				height: 100,
				name: task?.scene?.lead || 'Guide',
				value: n
			},
			marker
		);
		if (!task) panel = 'book';
	}
	function stop() {
		walking = auto = false;
		keys.clear();
		joy = [0, 0];
	}
	function interact() {
		if (panel || !task || busy) return;
		if (!near) {
			walking = true;
			auto = false;
			return;
		}
		stop();
		panel = 'case';
		hint = false;
	}
	function close() {
		panel = '';
		error = '';
	}
	async function send(action, fields = {}) {
		if (busy) return;
		busy = true;
		error = '';
		try {
			const prev = state.unlocked.length;
			snapshot = await api(action, { game, ...fields });
			if (action === 'answer') {
				text = state.unlocked.slice(prev).join(' ');
				panel = 'feedback';
			} else if (action === 'note') panel = 'book';
			else {
				close();
				place();
			}
		} catch (e) {
			error = e.message;
		} finally {
			busy = false;
		}
	}
	function choose(answer) {
		send('answer', { appearance: task.appearance, answer });
	}
	function next() {
		close();
		place();
	}
	function key(e) {
		if (e.target.matches('input,textarea,select') || busy) return;
		const k = e.key.toLowerCase();
		if (panel) {
			if (e.repeat) return;
			if (panel === 'case' && task?.options?.[Number(k) - 1]) choose(task.options[Number(k) - 1]);
			if (k === 'escape' || k === 'p') {
				if (panel === 'feedback') next();
				else close();
			}
			return;
		}
		if ('wasd'.includes(k)) {
			keys.add(k);
			walking = auto = false;
		}
		if (e.repeat) return;
		if (k === 'p' || k === 'e') interact();
		if (k === 'o') {
			auto = !auto;
			walking = false;
		}
		if (k === 'f') {
			stop();
			panel = 'book';
		}
	}
	function wheel(e) {
		const el = e.currentTarget;
		if (e.type === 'pointerdown') {
			el.setPointerCapture(e.pointerId);
			auto = walking = false;
		}
		if (!el.hasPointerCapture(e.pointerId)) return;
		const r = el.getBoundingClientRect(),
			x = e.clientX - r.left - r.width / 2,
			y = r.height / 2 - e.clientY + r.top,
			f = Math.max(32, Math.hypot(x, y));
		joy = [x / f, y / f];
	}
	onMount(() => {
		let id,
			dead = false,
			last = 0;
		function frame(now) {
			const dt = Math.min(0.06, (now - last) / 1000);
			last = now;
			let x = +keys.has('d') - keys.has('a') + joy[0],
				z = +keys.has('w') - keys.has('s') + joy[1];
			const dx = marker.x - player.x,
				dz = marker.z - player.z;
			near = Math.hypot(dx, dz) < 1.45;
			if (walking && near) interact();
			if (walking) {
				x = dx;
				z = dz;
			} else if (auto) [x, z] = heading;
			const len = Math.hypot(x, z);
			physics.moving = !panel && len > 0.1;
			if (physics.moving) {
				heading = [x / len, z / len];
				physics.phase += dt * 12;
				physics.dz = z;
				if (x) physics.face = Math.sign(x);
				player.x = Math.max(-3.6, Math.min(3.6, player.x + (dt * 5 * x) / len));
				player.z = Math.max(-0.8, Math.min(25, player.z + (dt * 5 * z) / len));
			}
			view.frame(now / 1000, marker);
			id = requestAnimationFrame(frame);
		}
		modules['./art/' + game + '.js']()
			.then((m) => {
				if (dead) return;
				art = m;
				view = m.paintWorld(cv, physics);
				place();
				frame(performance.now());
			})
			.catch((e) => {
				error = e.message;
				console.error(e);
			});
		return () => {
			dead = true;
			cancelAnimationFrame(id);
		};
	});
</script>

<svelte:window onkeydown={key} onkeyup={(e) => keys.delete(e.key.toLowerCase())} onblur={stop} />
<div class="field">
	<canvas
		bind:this={cv}
		aria-label="Journey"
		onpointerdown={(e) => {
			const o = view?.pick(e.offsetX, e.offsetY);
			if (o === marker) interact();
			else if (o?.role === 'lead' && task) {
				stop();
				panel = 'intro';
			}
		}}
	></canvas>
	<button
		class="book"
		onclick={() => {
			stop();
			panel = 'book';
		}}
	>
		☰　Journal · {state.passed}/{state.total}　·　{state.remaining} left today
	</button>
	{#if task}
		<button class="goal" onclick={interact}>
			{near ? 'Inspect' : walking ? 'Walking to' : 'Walk to'}　{task.location} →
		</button>
	{/if}
	<div
		class="wheel"
		role="application"
		aria-label="Movement"
		onpointerdown={wheel}
		onpointermove={wheel}
		onlostpointercapture={() => (joy = [0, 0])}
	>
		<i style:transform={'translate(' + joy[0] * 32 + 'px,' + -joy[1] * 32 + 'px)'}></i>
	</div>
	<button
		class="auto"
		onclick={() => {
			auto = !auto;
			walking = false;
		}}
	>
		{auto ? 'Stop' : 'O'}
	</button>
	<button class="act" onclick={() => (task ? interact() : (panel = 'book'))}>P</button>
	{#if panel}
		<div class="veil">
			<section>
				{#if portrait}<img src={portrait} alt="" />{/if}
				<div class="body">
					<small>
						Round {state.round} / {state.rounds} · {state.success} / {state.required} clues
					</small>
					{#if panel === 'intro' && task}
						<h2>{task.scene?.lead} · {task.scene?.title || task.location}</h2>
						<p>{task.scene?.intro || task.action}</p>
						<p>
							Tap your destination to walk there, or steer with the wheel or WASD. P interacts, O
							keeps walking. Choose by tapping or pressing a number.
						</p>
						<button
							onclick={() => {
								close();
								interact();
							}}
						>
							Find {task.location} →
						</button>
					{:else if panel === 'case' && task}
						<h2 dir="auto">{task.question}</h2>
						<p>{task.scene?.context || ''}</p>
						<p dir="auto">{task.evidence}</p>
						{#each task.options || [] as option, i}<button
								disabled={busy}
								onclick={() => choose(option)}
							>
								{i + 1}　<bdi>{option}</bdi>
							</button>{/each}
						{#if !task.options}<textarea bind:value={text} placeholder="Evidence and source"
							></textarea><button
								onclick={() => send('answer', { response: text, appearance: task.appearance })}
							>
								Submit
							</button>{/if}
						<button onclick={() => (hint = !hint)}>Hint</button><button onclick={close}>
							Back
						</button>
						{#if hint}<p>{task.hint}</p>{/if}
					{:else if panel === 'feedback'}
						<h2>
							{state.feedback?.ok
								? 'Clue recovered'
								: state.waiting
									? 'Under review'
									: 'Try this clue later'}
						</h2>
						<p>{state.feedback?.why}</p>
						<p>
							{state.feedback?.ok
								? state.feedback.transfer
								: 'This attempt counted. Missed clues return in a later round or on a fresh day.'}
						</p>
						<b>{text}</b>
						<button onclick={next}>Continue →</button>
					{:else}
						<h2>{state.ending ? 'Journey complete' : 'Field journal'}</h2>
						{#if !task && !state.ending}<p>
								{state.waiting
									? 'Waiting for review.'
									: 'New attempts at 00:05 UTC+3. You can still explore and review your clues.'}
							</p>
							<button onclick={() => send('journey')}>Refresh</button>{/if}
						<button onclick={close}>Explore</button>
						{#each state.unlocked as line}<p>{line}</p>{/each}
						{#each state.book as item}<details>
								<summary>{item.location} · {item.question}</summary>{item.why}
							</details>{/each}
					{/if}
				</div>
			</section>
		</div>
	{/if}
	{#if error}<strong role="alert">{error}</strong>{/if}
</div>

<style>
	.field {
		position: relative;
		flex: 1;
		min-height: 0;
		overflow: hidden;
		color: #39291f;
		background: #d6e5cf;
		font: 17px/1.35 Georgia;
	}
	canvas,
	.veil {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		touch-action: none;
	}
	button,
	.wheel,
	section {
		background: #fff4d8;
		border: 2px solid #412b25;
		border-radius: 17px;
		color: inherit;
		box-shadow: 0 3px #442b2855;
		padding: 12px;
		font: 700 15px Georgia;
		cursor: pointer;
	}
	.field > button,
	.wheel,
	strong {
		position: absolute;
	}
	.book,
	strong {
		top: 12px;
		left: 12px;
	}
	.goal {
		bottom: 152px;
		left: 50%;
		transform: translateX(-50%);
		width: max-content;
		max-width: 95%;
	}
	.wheel,
	.act,
	.auto {
		bottom: 20px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		touch-action: none;
		user-select: none;
	}
	.wheel {
		left: 16px;
		width: 116px;
		height: 116px;
		box-sizing: border-box;
		background: #fff3ce99;
		outline: 2px dashed #634b36;
		outline-offset: -8px;
	}
	i,
	.act {
		background: #ffcf65;
		border-radius: 50%;
		width: 44px;
		height: 44px;
		border: 2px solid;
	}
	.act {
		right: 16px;
		width: 84px;
		height: 84px;
		font-size: 30px;
	}
	.auto {
		right: 107px;
		width: 54px;
		height: 54px;
	}
	.veil {
		background: #24140836;
		display: flex;
		align-items: end;
		justify-content: center;
		touch-action: pan-y;
	}
	section {
		display: flex;
		align-items: end;
		width: min(760px, 94%);
		box-sizing: border-box;
		margin-bottom: 2vh;
		padding: 0;
		overflow: hidden;
		cursor: auto;
	}
	img {
		width: 29%;
		max-height: 42vh;
	}
	.body {
		flex: 1;
		min-width: 0;
		max-height: 70dvh;
		overflow: auto;
		padding: 20px;
		overflow-wrap: anywhere;
	}
	h2,
	p {
		margin: 8px 0;
	}
	small {
		color: #884627;
		font: 700 12px system-ui;
	}
	section button {
		margin: 5px 5px 4px 0;
		background: #ffe5a7;
	}
	section button:hover,
	.goal:hover {
		background: #ffcb60;
	}
	details {
		padding: 9px 0;
	}
	strong {
		background: white;
		color: maroon;
	}
	@media (max-width: 600px) {
		section {
			display: block;
			position: relative;
		}
		img {
			position: absolute;
			right: 0;
			top: 0;
			width: 54px;
		}
		.body {
			padding: 14px;
		}
		.body small {
			display: block;
			padding-right: 48px;
			min-height: 37px;
		}
		.body button {
			width: 100%;
		}
	}
</style>
