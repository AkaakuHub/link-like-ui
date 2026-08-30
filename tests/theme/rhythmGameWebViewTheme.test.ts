import { describe, expect, it } from "vitest";
import { getRhythmGameWebViewVerticalLayout } from "../../src/theme/rhythmGameWebView";

describe("5.1.0スクショウWebView Popup", () => {
	it("stretch anchorとsizeDeltaから縦領域を復元する", () => {
		expect(getRhythmGameWebViewVerticalLayout(1080)).toEqual({
			popupHeight: 1040,
			viewportTop: 122,
			viewportHeight: 678,
			footerTop: 800,
		});
	});

	it("有効なCanvas高だけを受け付ける", () => {
		expect(() => getRhythmGameWebViewVerticalLayout(40)).toThrow(RangeError);
		expect(() => getRhythmGameWebViewVerticalLayout(Number.NaN)).toThrow(
			RangeError,
		);
	});
});
