import { readFile } from "node:fs/promises";
import { Button, ThemeProvider } from "@mui/material";
import { chromium } from "playwright-core";
import { createElement as h } from "react";
import { renderToString } from "react-dom/server";
import { linkLikeTheme } from "../dist/index.js";

import { compare } from "./pixelComparison.mjs";

const browser = await chromium.launch();
try {
	const page = await browser.newPage({ deviceScaleFactor: 1 });
	const font = await readFile(
		new URL("../src/assets/fonts/RodinPro-B.ttf", import.meta.url),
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
			`<style>@font-face{font-family:"Rodin Pro B";font-weight:700;src:url(data:font/ttf;base64,${font.toString("base64")})}</style>${html}`,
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
				await document.fonts.load('700 30px "Rodin Pro B"', text);
				const style = getComputedStyle(element);
				const range = document.createRange();
				range.selectNodeContents(element);
				const rect = range.getBoundingClientRect();
				const box = element.getBoundingClientRect();
				return {
					text,
					color: style.color,
					font: style.font,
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
