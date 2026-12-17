import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { chromium } from "playwright-core";
import { compare } from "./pixelComparison.mjs";

import { compareInsets } from "./screenInsets.mjs";

const [mode, source, setting] = process.argv.slice(2);
const levels = ["normal", "hard", "expert", "master"];
const preparation = ["prepare", "prepare-empty", "show-friend"].includes(mode);
const landscape = levels.includes(mode) || preparation;
const modes = [
	"stage",
	"disabled",
	"learning",
	"quest",
	"map",
	"info",
	"deck",
	"friend",
];
if (!source || (!landscape && !modes.includes(mode)))
	throw new Error("比較する画面名と参照画像を指定してください");
const reference = (await readFile(source)).toString("base64");
const root = resolve("playground/dist");
const browser = await chromium.launch();
try {
	const page = await browser.newPage({ deviceScaleFactor: 1 });
	const missing = [];
	await page.route("**/*", async (route) => {
		const url = new URL(route.request().url());
		const file = resolve(
			root,
			url.pathname === "/components"
				? "index.html"
				: `.${decodeURIComponent(url.pathname)}`,
		);
		if (url.origin !== "http://localhost" || !file.startsWith(root + sep))
			return route.abort();
		try {
			await route.fulfill({ path: file });
		} catch {
			missing.push(url.pathname);
			await route.abort();
		}
	});
	const size = await page.evaluate(async (data) => {
		const image = new Image();
		image.src = `data:image/png;base64,${data}`;
		await image.decode();
		return { width: image.width, height: image.height };
	}, reference);
	await page.setViewportSize(size);
	await page.goto("http://localhost/components");
	const launch = landscape
		? "スクショウ楽曲選択"
		: mode === "disabled"
			? "スクステ工事中・ロック"
			: "スクステLIVE選択";
	await page.getByRole("button", { name: launch, exact: true }).click();
	const dialog = page.locator("dialog[open]");
	const press = (name) =>
		dialog.getByRole("button", { name, exact: true }).click();
	if (levels.includes(mode))
		await dialog.locator("[data-difficulty]").nth(levels.indexOf(mode)).click();
	if (preparation) {
		if (mode === "prepare-empty")
			await dialog
				.locator("[data-difficulty]")
				.nth(levels.indexOf("master"))
				.click();
		await press("決定");
		if (mode === "prepare-empty") {
			await press("OK");
			await press("02");
		}
	}
	if (mode === "show-friend") await press("LIVE開始");
	if (mode === "learning") await press("Learning Live");
	if (["quest", "map", "info", "deck", "friend"].includes(mode))
		await press("Quest Live");
	if (["map", "info", "deck", "friend"].includes(mode)) await press("エリア 1");
	if (["info", "deck", "friend"].includes(mode)) await press("1-01");
	if (["deck", "friend"].includes(mode)) await press("決定");
	if (mode === "friend") await press("LIVE開始");
	await page.evaluate(async () => {
		await Promise.all(
			[...document.images]
				.filter((img) => img.closest("dialog[open]"))
				.map((img) => img.decode()),
		);
		await Promise.all(
			document
				.getAnimations()
				.filter((a) => Number.isFinite(a.effect.getComputedTiming().endTime))
				.map((a) => a.finished),
		);
		await document.fonts.ready;
		const urls = new Set();
		for (const el of document.querySelectorAll(
			"dialog[open], dialog[open] *",
		)) {
			for (const pseudo of [null, "::before", "::after"]) {
				const style = getComputedStyle(el, pseudo);
				for (const match of style.backgroundImage.matchAll(/url\("([^"]+)"\)/g))
					urls.add(match[1]);
			}
		}
		await Promise.all(
			Array.from(urls, async (url) => {
				const image = new Image();
				image.src = url;
				await image.decode();
			}),
		);
	});
	if (missing.length) throw new Error(missing.join(", "));
	const actual = await page.screenshot();
	const metrics = await page.evaluate(compare, {
		actual: actual.toString("base64"),
		reference,
	});
	console.log({ mode, ...size, ...metrics });
	if (setting) {
		if (!landscape) throw new Error("安全領域の推定はスクショウ専用です");
		const { image, ...diagnostic } = await compareInsets(
			page,
			actual,
			reference,
			setting,
		);
		const fitted = await page.evaluate(compare, {
			actual: image.toString("base64"),
			reference,
		});
		console.log({ diagnostic, fitted });
	}
} finally {
	await browser.close();
}
