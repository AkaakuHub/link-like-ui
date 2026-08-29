import { describe, expect, it } from "vitest";
import {
	calculateExpandScale,
	scaleUnityPixels,
	unityToCssLength,
	unityToCssPixels,
} from "../../src/theme/scale";

describe("公式CanvasScalerの寸法変換", () => {
	it("1080×1920の公式単位を360×640のCSS寸法へ変換する", () => {
		expect(unityToCssPixels(1008)).toBe(336);
		expect(unityToCssPixels(428)).toBeCloseTo(142.66666666666666);
		expect(unityToCssPixels(158)).toBeCloseTo(52.666666666666664);
	});

	it("公式単位をviewport対応のCSS長へ変換する", () => {
		expect(unityToCssLength(1080)).toBe("min(100vw, 56.25dvh)");
		expect(unityToCssLength(1920)).toBe("min(177.77777777777777vw, 100dvh)");
		expect(unityToCssLength(36)).toBe("min(3.3333333333333335vw, 1.875dvh)");
		expect(unityToCssLength(-88)).toBe(
			"calc(-1 * min(8.148148148148149vw, 4.583333333333333dvh))",
		);
		expect(unityToCssLength(0)).toBe("0px");
	});

	it("Expandは幅比と高さ比の小さい方を単一scaleにする", () => {
		expect(calculateExpandScale(360, 800)).toBe(1 / 3);
		expect(calculateExpandScale(500, 640)).toBe(1 / 3);
		expect(scaleUnityPixels(1008, 360, 800)).toBe(336);
		expect(scaleUnityPixels(-88, 360, 800)).toBeCloseTo(-88 / 3);
		expect(scaleUnityPixels(-88, 500, 640)).toBeCloseTo(-88 / 3);
	});
});
