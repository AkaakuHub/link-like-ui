import { describe, expect, it } from "vitest";
import {
	calculateExpandScale,
	scaleUnityPixels,
	unityToCssPixels,
} from "../../src/theme";

describe("公式CanvasScalerの寸法変換", () => {
	it("1080×1920の公式単位を360×640のCSS寸法へ変換する", () => {
		expect(unityToCssPixels(1008)).toBe(336);
		expect(unityToCssPixels(428)).toBeCloseTo(142.66666666666666);
		expect(unityToCssPixels(158)).toBeCloseTo(52.666666666666664);
	});

	it("Expandは幅比と高さ比の小さい方を単一scaleにする", () => {
		expect(calculateExpandScale(360, 800)).toBe(1 / 3);
		expect(calculateExpandScale(500, 640)).toBe(1 / 3);
		expect(scaleUnityPixels(1008, 360, 800)).toBe(336);
	});
});
