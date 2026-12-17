import { readFile } from "node:fs/promises";
import { Button, ThemeProvider } from "@mui/material";
import { chromium } from "playwright-core";
import { createElement as h } from "react";
import { renderToString } from "react-dom/server";
import { linkLikeTheme } from "../dist/index.js";

async function compare({ actual, reference }) {
	const pixels = async (base64) => {
		const img = new Image();
		img.src = `data:image/png;base64,${base64}`;
		await img.decode();
		const canvas = document.createElement("canvas");
		canvas.width = img.width;
		canvas.height = img.height;
		const ctx = canvas.getContext("2d");
		ctx.drawImage(img, 0, 0);
		return ctx.getImageData(0, 0, img.width, img.height);
	};
	const a = await pixels(actual);
	const b = await pixels(reference);
	if (a.width !== b.width || a.height !== b.height)
		throw new Error(`DOM ${a.width}×${a.height}, atlas ${b.width}×${b.height}`);
	let exact = 0;
	let delta = 0;
	const count = a.width * a.height;
	for (let i = 0; i < a.data.length; i += 4) {
		const alpha = a.data[i + 3],
			target = b.data[i + 3];
		let error = Math.abs(alpha - target);
		for (let j = i; j < i + 3; j++)
			error += Math.abs(a.data[j] * alpha - b.data[j] * target) / 255;
		delta += error;
		if (error === 0) exact++;
	}
	return {
		pixels: count,
		exact,
		exactPercent: (100 * exact) / count,
		similarityPercent: 100 * (1 - delta / (count * 4 * 255)),
	};
}

const browser = await chromium.launch();
try {
	const page = await browser.newPage({ deviceScaleFactor: 1 });
	const font = await readFile(
		new URL("../src/assets/fonts/NotoSansJP-Medium.ttf", import.meta.url),
	);
	for (const [name, color] of [
		["ok", "primary"],
		["cancel", "inherit"],
	]) {
		const html = renderToString(
			h(
				ThemeProvider,
				{ theme: linkLikeTheme },
				h(Button, { "data-rhythm-game": true, color }),
			),
		);
		await page.setContent(
			`<style>@font-face{font-family:"Noto Sans JP";font-weight:500;src:url(data:font/ttf;base64,${font.toString("base64")})}</style>${html}`,
		);
		const button = page.locator("button");
		const actual = await button.screenshot({
			omitBackground: true,
			animations: "disabled",
		});
		const reference = await readFile(
			new URL(`../src/assets/rhythmGameOption/${name}.png`, import.meta.url),
		);
		const label = await button.evaluate(
			async (element, text) => {
				element.textContent = text;
				await document.fonts.ready;
				const style = getComputedStyle(element);
				const range = document.createRange();
				range.selectNodeContents(element);
				const rect = range.getBoundingClientRect();
				const box = element.getBoundingClientRect();
				return {
					text,
					color: style.color,
					font: style.fontSize,
					centerX: rect.x + rect.width / 2 - box.x,
					centerY: rect.y + rect.height / 2 - box.y,
				};
			},
			name === "ok" ? "決定" : "戻る",
		);
		console.log(
			name,
			label,
			await page.evaluate(compare, {
				actual: actual.toString("base64"),
				reference: reference.toString("base64"),
			}),
		);
	}
} finally {
	await browser.close();
}
