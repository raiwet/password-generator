// The Password Generator's tests
import { test, expect, toolTests } from '../.site/tests/kit/common.mjs';

toolTests({ name: 'Password Generator' });

test('makes a new password each time, with the words asked for', async ({ page }) => {
	await page.goto('./');
	const password = () => page.locator('#password').textContent();
	const first = await password();
	expect(first.length).toBeGreaterThan(12);
	await page.click('#new-password');
	expect(await password()).not.toBe(first);
	await page.click('label:has(input[name=words][value="3"])');
	expect((await password()).split('-').filter(part => /[a-z]/i.test(part))).toHaveLength(3);
});

test('?plain shows only the password, for Shortcuts', async ({ page }) => {
	await page.goto('./?plain&words=3&sep=pound');
	const text = (await page.locator('body').innerText()).trim();
	expect(text).toMatch(/^\S+$/);
	expect(text).toContain('#');
	await expect(page.locator('main')).toHaveCount(0);
});
