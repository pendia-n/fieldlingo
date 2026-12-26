import { chromium, expect } from '@playwright/test';
import { play } from '../src/lib/server/play.js';
import openings from '../src/lib/server/openings.json' with { type: 'json' };
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
try {
	const p = await browser.newPage({ viewport: { width: 390, height: 790 } });
	const errors = [];
	p.on('pageerror', (e) => {
		errors.push(e.message);
		console.log(e.stack.slice(0, 320));
	});
	p.on('console', (m) => {
		if (m.type() === 'error') console.log(m.text().slice(0, 150));
	});
	let db, now, game, journey;
	const env = {
		DB: {
			prepare(sql) {
				const stmt = db.prepare(sql);
				return {
					bind(...args) {
						return {
							first: () => stmt.get(...args),
							all: () => ({ results: stmt.all(...args) }),
							run: () => ({ meta: stmt.run(...args) })
						};
					}
				};
			}
		}
	};
	// Exercise the real game handlers against a local, deterministic set of opening cases.
	const request = (body) => play(env, 'test', 'sid', body, openings, now);
	await p.route('**/api', async (route) => {
		const b = route.request().postDataJSON();
		const json = b.action === 'me' ? { name: 'test' } : await request(b);
		if (b.action === 'activate' || b.action === 'answer') {
			game = b.game;
			journey = json;
		}
		await route.fulfill({ json });
	});
	p.setDefaultTimeout(10000);
	const button = (name) => p.getByRole('button', { name, exact: true });
	const intro = p.getByRole('button', { name: /^Find .+ →$/ });
	const writing = p.getByLabel('Private writing');
	const reading = p.getByLabel('Choose reading');
	const visited = new Set();
	async function leave() {
		await button('← Atlas').click();
		await p.waitForURL('**/atlas');
		await expect(p.locator('.card').first()).toBeEnabled();
	}
	async function reopen(card) {
		await card.click();
		await intro.waitFor();
		await p.keyboard.press('Escape');
		await p.locator('.book').click();
		await expect(p.getByRole('heading', { name: 'Field journal' })).toBeVisible();
	}
	for (let i = 0; i < 10; i++) {
		now = Date.UTC(2026, 0, 1, 12);
		db = new DatabaseSync(':memory:');
		for (const f of ['schema.sql', 'campaign.sql']) db.exec(readFileSync(f, 'utf8'));
		db.exec("INSERT INTO players VALUES('test','','')");
		await p.goto(process.env.APP || 'http://127.0.0.1:5192/');
		await p.getByText('Sign out').waitFor();
		assert.equal(await p.locator('iframe').count(), 0);
		const card = p.locator('.card').nth(i);
		await card.click();
		await intro.click();
		const first = openings[game][journey.task.index];
		assert.equal(journey.task.id, first.id);
		const option = p
			.locator('.body button:has(bdi)')
			.nth(journey.task.options.indexOf(first.correctAnswer));
		await option.waitFor();
		assert(
			await p
				.locator('canvas')
				.evaluate(
					(c) => c.width >= 390 && c.getContext('2d').getImageData(100, 100, 1, 1).data[3] > 0
				)
		);
		await p.setViewportSize({ width: 1200, height: 750 });
		await option.click();
		await expect(p.getByRole('heading', { name: 'Clue recovered' })).toBeVisible();
		assert.equal(journey.passed, 1);
		const nextId = journey.task.id;
		const progress = await p.locator('.book').innerText();
		await p.setViewportSize({ width: 390, height: 790 });
		await button('Read & write').click();
		await writing.waitFor();
		assert((await reading.locator('option').count()) >= 6);
		await reading.selectOption('0');
		await expect(p.locator('.reading a')).toHaveAttribute('href', /^https:\/\//);
		const note = game + ' · Café 🌿\n' + first.question;
		await writing.fill(note);
		await button('Next reading →').click();
		await expect(writing).toHaveValue('');
		await reading.selectOption('0');
		await expect(writing).toHaveValue(note);
		await button('Check your work').click();
		await expect(p.locator('.reading .prompt')).toHaveText(/\S/);
		await button('Save writing').click();
		await expect(p.locator('.reading [role=status]')).toHaveText('Saved to your private notebook.');
		await button('← Back').click();
		await button('Continue →').click();
		await expect(p.locator('.veil')).toBeHidden();
		await leave();
		await reopen(card);
		assert.equal(journey.task.id, nextId);
		await button('Reading desk').click();
		await writing.waitFor();
		await reading.selectOption('0');
		await expect(writing).toHaveValue(note);
		await button('← Back').click();
		const entry = p.locator('.body details').filter({ hasText: 'Practise from memory' });
		await expect(entry).toHaveCount(1);
		await expect(entry.locator('summary')).toContainText(first.question);
		await entry.locator('summary').click();
		await button('Practise from memory').click();
		const guess = p.getByLabel('Answer from memory');
		await guess.fill(first.correctAnswer);
		await button('Compare').click();
		await expect(p.getByText('Matches the saved wording.')).toBeVisible();
		await button('Practise again').click();
		await expect(guess).toHaveValue('');
		await button('Journal').click();
		await button('Explore').click();
		assert.equal(await p.locator('.book').innerText(), progress);
		await leave();
		const resumed = await request({ action: 'journey', game });
		assert.equal(resumed.passed, 1);
		assert.equal(resumed.remaining, resumed.daily - 1);
		assert.equal(resumed.task.id, nextId);
		if (i === 0) {
			// Advance across the daily allowance in SQLite to unlock a second stop.
			let state = resumed;
			for (const c of openings[game].slice(1, 5)) {
				if (!state.remaining) {
					now += 86400000;
					state = await request({ action: 'journey', game });
				}
				assert.equal(state.task.id, c.id);
				state = await request({
					action: 'answer',
					game,
					appearance: state.task.appearance,
					answer: c.correctAnswer
				});
			}
			await reopen(card);
			const stops = p.locator('details').filter({ hasText: 'Revisit a place' });
			await stops.locator('summary').click();
			await stops.getByRole('button', { name: first.rpg_location, exact: true }).click();
			await button('Return to current stop →').click();
			await expect(intro).toContainText(state.task.location);
			await p.keyboard.press('Escape');
			await leave();
		}
		visited.add(game);
		console.log(game, 'passed opening, writing, resume and recall');
		db.close();
	}
	assert.equal(visited.size, 10);
	assert.deepEqual(errors, []);
} finally {
	await browser.close();
}
