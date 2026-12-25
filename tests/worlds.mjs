import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { pairs } from '../src/lib/server/progress.js';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
try {
	for (const game of pairs) {
		const p = await browser.newPage({ viewport: { width: 390, height: 790 } });
		let errors = [];
		p.on('pageerror', (e) => errors.push(e.message.slice(0, 100)));
		const base = {
			book: [],
			unlocked: [],
			remaining: 3,
			success: 0,
			round: 1,
			rounds: 64,
			passed: 0,
			total: 222,
			daily: 3,
			required: 4,
			returning: 0,
			task: {
				location: 'Harbour',
				action: 'Find the box',
				hint: 'Inspect the notes',
				question: 'Pick a number',
				options: ['One', 'Two'],
				index: 0,
				appearance: 'test'
			}
		};
		await p.route('https://game.test/**', (r) => {
			const route = new URL(r.request().url()).pathname;
			if (route === '/api')
				return r.fulfill({
					json:
						r.request().postDataJSON().action === 'answer'
							? { ...base, feedback: { ok: true, why: 'Good' } }
							: base
				});
			return r.fulfill({
				contentType: 'text/html',
				body: readFileSync('static/' + game + '.html', 'utf8')
			});
		});
		await p.goto('https://game.test/' + game);
		await p.addScriptTag({ path: 'static/campaign.js' });
		try {
			for (const name of ['Walk to the marker', 'Inspect the evidence', 'One', 'Confirm']) {
				await p.locator('#sheet button').filter({ hasText: name }).first().click({ timeout: 6000 });
			}
			await p.getByText('Evidence filed').waitFor({ timeout: 3000 });
			assert.deepEqual(errors, []);
			console.log(game, 'PASS');
		} catch (e) {
			console.log(game, errors.slice(0, 2), e.message.slice(0, 120));
			process.exitCode = 1;
			break;
		} finally {
			await p.close();
		}
	}
} finally {
	await browser.close();
}
