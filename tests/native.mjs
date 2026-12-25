import { chromium } from '@playwright/test';
import { play } from '../src/lib/server/play.js';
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
	let db;
	await p.route('**/api', async (route) => {
		const b = route.request().postDataJSON();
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
		const json = b.action === 'me' ? { name: 'test' } : await play(env, 'test', 'sid', b);
		await route.fulfill({ json });
	});
	p.setDefaultTimeout(6000);
	for (let i = 0; i < 10; i++) {
		db = new DatabaseSync(':memory:');
		for (const f of ['schema.sql', 'campaign.sql']) db.exec(readFileSync(f, 'utf8'));
		db.exec("INSERT INTO players VALUES('test','','')");
		await p.goto(process.env.APP || 'http://127.0.0.1:5192/');
		await p.getByText('Sign out').waitFor();
		assert.equal(await p.locator('iframe').count(), 0);
		await p.locator('.card').nth(i).click();
		await p.waitForTimeout(600);
		console.log(i, (await p.locator('body').innerText()).slice(0, 110));
		if (!(await p.locator('.body button').count())) continue;
		await p.locator('.body button').first().click();
		await p.waitForTimeout(1250);
		assert(
			await p
				.locator('canvas')
				.evaluate(
					(c) => c.width >= 390 && c.getContext('2d').getImageData(100, 100, 1, 1).data[3] > 0
				)
		);
		await p.setViewportSize({ width: 1200, height: 750 });
		await p.locator('.body button').first().click();
		await p.getByText('Continue →').waitFor();
		await p.setViewportSize({ width: 390, height: 790 });
	}
	assert.deepEqual(errors, []);
} finally {
	await browser.close();
}
