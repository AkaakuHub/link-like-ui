import { describe, expect, it } from "vitest";
import { linkLikeTheme, linkLikeTokens } from "../../src/theme";

describe("5.1.0共通UIテーマ", () => {
	it("PopupとButtonの公式値をMUI overrideへ公開する", () => {
		expect(linkLikeTheme.typography.fontFamily).toBe(
			'"Noto Sans JP", sans-serif',
		);
		expect(linkLikeTheme.transitions.duration.shortest).toBe(100);
		expect(linkLikeTokens.popup.width).toBe("336px");
		expect(linkLikeTokens.popup.buttonHeight).toBe("52.666666666666664px");
	});

	it("ColorTintの比率をbyte値から保持する", () => {
		expect(linkLikeTokens.interaction.highlightBrightness).toBe(245 / 255);
		expect(linkLikeTokens.interaction.pressedBrightness).toBe(200 / 255);
		expect(linkLikeTokens.interaction.disabledOpacity).toBe(128 / 255);
	});

	it("入力欄とTabを公式単位から変換する", () => {
		expect(linkLikeTokens.input.width).toBe("234.3363037109375px");
		expect(linkLikeTokens.input.radius).toBe("22.666666666666664px");
		expect(linkLikeTokens.tab.width).toBe("159.33333333333331px");
		expect(linkLikeTokens.tab.indicatorHeight).toBe("1.7142857142857144px");
	});
});
