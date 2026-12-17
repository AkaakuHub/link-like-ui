import { PNG } from "pngjs";

function distance(a, b) {
	if (a.width !== b.width || a.height !== b.height)
		throw new Error("画面と参照画像の寸法が異なります");
	let total = 0;
	for (let index = 0; index < a.data.length; index += 4) {
		for (let c = index; c < index + 3; c++)
			total += Math.abs(a.data[c] - b.data[c]);
	}
	return total / (3 * a.width * a.height);
}

export async function compareInsets(page, initial, reference, setting) {
	const target = PNG.sync.read(Buffer.from(reference, "base64"));
	const client = await page.context().newCDPSession(page);
	const safe = page.locator("dialog[open] [data-safe]");
	const scale = await page
		.locator("[data-screen]")
		.evaluate((el) => el.getBoundingClientRect().height / el.offsetHeight);
	const results = new Map();
	let best = {
		insets: [0, 0, 0, 0],
		error: distance(PNG.sync.read(initial), target),
		image: initial,
	};
	const baseline = best.error;
	async function measure(insets) {
		const [top, right, bottom, left] = insets;
		const key = insets.join(",");
		if (results.has(key)) return;
		const css = insets.map((n) => n / scale);
		await safe.evaluate((el, values) => {
			el.style.inset = values.map((px) => `${px}px`).join(" ");
		}, css);
		const { data } = await client.send("Page.captureScreenshot", {
			format: "png",
			optimizeForSpeed: true,
		});
		const image = Buffer.from(data, "base64");
		const error = distance(PNG.sync.read(image), target);
		results.set(key, error);
		if (error < best.error || setting !== "fit")
			best = { insets: [top, right, bottom, left], error, image };
	}
	if (setting === "fit") {
		const horizontal = Math.floor(target.width / 8);
		const vertical = Math.floor(target.height / 7);
		async function scan(indices, lo, hi, step) {
			const base = best.insets;
			for (let n = lo; n <= hi; n += step)
				await measure(base.map((v, i) => (indices.includes(i) ? n : v)));
		}
		await scan([1, 3], 0, horizontal, 24);
		await scan([2], 0, vertical, 16);
		for (const step of [8, 2, 1]) {
			for (const indices of [[1, 3], [2], [0], [1], [3]]) {
				const mid = best.insets[indices[0]];
				const span = step === 8 ? 16 : step === 2 ? 6 : 1;
				await scan(indices, Math.max(0, mid - span), mid + span, step);
			}
		}
	} else {
		const insets = setting.split(",").map(Number);
		if (
			insets.length !== 4 ||
			!insets.every((n) => Number.isInteger(n) && n >= 0)
		)
			throw new Error("余白は上、右、下、左の順にピクセル数で指定してください");
		await measure(insets);
	}
	return {
		baseline,
		mae: best.error,
		topRightBottomLeft: best.insets,
		samples: results.size,
		image: best.image,
	};
}
