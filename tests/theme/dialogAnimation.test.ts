import { describe, expect, it } from "vitest";
import {
	createDialogOpacityKeyframes,
	createDialogScaleKeyframes,
	LINK_LIKE_UI_FRAME_RATE,
} from "../../src/theme/dialogAnimation";

describe("PopupScaleAnimation", () => {
	it("60fpsの各frameへOutQuartのopen scaleを投影する", () => {
		const keyframes = createDialogScaleKeyframes("open", 0.2, 0.2);

		expect(Object.keys(keyframes)).toHaveLength(
			0.2 * LINK_LIKE_UI_FRAME_RATE + 1,
		);
		expect(keyframes["0%"]).toEqual({
			transform: "scale(0.20000000298023224)",
		});
		expect(keyframes["50%"]).toEqual({
			transform: "scale(0.949999988079071)",
		});
		expect(keyframes["100%"]).toEqual({ transform: "scale(1)" });
	});

	it("60fpsの各frameへInQuartのclose scaleを投影する", () => {
		const keyframes = createDialogScaleKeyframes("close", 0.15, 0.2);

		expect(Object.keys(keyframes)).toHaveLength(
			Math.round(0.15 * LINK_LIKE_UI_FRAME_RATE) + 1,
		);
		expect(keyframes["0%"]).toEqual({ transform: "scale(1)" });
		expect(keyframes["100%"]).toEqual({
			transform: "scale(0.19999998807907104)",
		});
	});

	it("60fpsの各frameへOutQuartとInQuartのopacityを投影する", () => {
		const openKeyframes = createDialogOpacityKeyframes("open", 0.1);
		const closeKeyframes = createDialogOpacityKeyframes("close", 0.15);

		expect(Object.keys(openKeyframes)).toHaveLength(7);
		expect(openKeyframes["0%"]).toEqual({ opacity: 0 });
		expect(openKeyframes["50%"]).toEqual({ opacity: 0.9375 });
		expect(openKeyframes["100%"]).toEqual({ opacity: 1 });
		expect(Object.keys(closeKeyframes)).toHaveLength(10);
		expect(closeKeyframes["0%"]).toEqual({ opacity: 1 });
		expect(closeKeyframes["100%"]).toEqual({ opacity: 0 });
	});

	it("PopupBackgroundのcloseへOutQuartの色alphaを投影する", () => {
		const keyframes = createDialogOpacityKeyframes("close", 0.15, "out");

		expect(keyframes["0%"]).toEqual({ opacity: 1 });
		expect(keyframes["100%"]).toEqual({ opacity: 0 });
		expect(Object.values(keyframes)[3]?.opacity).toBe(0.1975308656692505);
	});
});
