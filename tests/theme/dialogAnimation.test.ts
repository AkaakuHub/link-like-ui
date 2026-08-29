import { describe, expect, it } from "vitest";
import {
	createDialogScaleKeyframes,
	LINK_LIKE_UI_FRAME_RATE,
} from "../../src/theme/dialogAnimation";

describe("PopupScaleAnimation", () => {
	it("60fpsの各frameへOutQuartのopen scaleを投影する", () => {
		const keyframes = createDialogScaleKeyframes("open", 0.2, 0.2);

		expect(Object.keys(keyframes)).toHaveLength(
			0.2 * LINK_LIKE_UI_FRAME_RATE + 1,
		);
		expect(keyframes["0%"]).toEqual({ transform: "scale(0.2)" });
		expect(keyframes["50%"]).toEqual({ transform: "scale(0.95)" });
		expect(keyframes["100%"]).toEqual({ transform: "scale(1)" });
	});

	it("60fpsの各frameへInQuartのclose scaleを投影する", () => {
		const keyframes = createDialogScaleKeyframes("close", 0.15, 0.2);

		expect(Object.keys(keyframes)).toHaveLength(
			Math.round(0.15 * LINK_LIKE_UI_FRAME_RATE) + 1,
		);
		expect(keyframes["0%"]).toEqual({ transform: "scale(1)" });
		expect(keyframes["100%"]).toEqual({
			transform: "scale(0.19999999999999996)",
		});
	});
});
