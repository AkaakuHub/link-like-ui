import { describe, expect, it } from "vitest";
import {
	createLoadingCircles,
	createLoadingIndicatorSvg,
	linkLikeTheme,
	linkLikeTokens,
} from "../../src/theme";

describe("5.1.0共通UIテーマ", () => {
	it("PopupとButtonの公式値をMUI overrideへ公開する", () => {
		expect(linkLikeTheme.typography.fontFamily).toBe(
			'"Noto Sans JP", sans-serif',
		);
		expect(linkLikeTheme.transitions.duration.shortest).toBe(100);
		expect(linkLikeTokens.popup.width).toBe("336px");
		expect(linkLikeTokens.popup.buttonHeight).toBe("52.666666666666664px");
		expect(linkLikeTokens.popup.buttonVisibleInset).toBe("6.333333333333333px");
		expect(linkLikeTokens.popup.buttonShadowOpacity).toBe(11 / 255);
		expect(linkLikeTokens.popup.backdropOpacity).toBe(0.6666666865348816);
		expect(linkLikeTokens.popup.initialScale).toBe(0.2);
		expect(linkLikeTokens.popup.fadeOpenSeconds).toBe(0.10000000149011612);
		expect(linkLikeTokens.popup.scaleCloseSeconds).toBe(0.15000000596046448);
		expect(linkLikeTokens.popup.titleWidth).toBe("298.66666666666663px");
		expect(linkLikeTokens.popup.footerWidth).toBe("360px");
		expect(linkLikeTokens.popup.scrollbarWidth).toBe("2.6666666666666665px");
		expect(linkLikeTokens.popup.scrollbarRadius).toBe("1.3333333333333333px");
	});

	it("ColorTintの比率をbyte値から保持する", () => {
		expect(linkLikeTheme.palette.primary.main).toBe("#7bb3fd");
		expect(linkLikeTokens.gradient.tabIndicator).toBe(
			"linear-gradient(90deg, #63deff, #79b2ff)",
		);
		expect(linkLikeTokens.interaction.highlightBrightness).toBe(245 / 255);
		expect(linkLikeTokens.interaction.pressedBrightness).toBe(200 / 255);
		expect(linkLikeTokens.interaction.disabledOpacity).toBe(128 / 255);
	});

	it("Typographyを共通popupの文字階層へ割り当てる", () => {
		expect(linkLikeTheme.typography.h1.fontSize).toBe("15.333333333333332px");
		expect(linkLikeTheme.typography.h2.fontSize).toBe("14.666666666666666px");
		expect(linkLikeTheme.typography.body1.fontSize).toBe("12px");
		expect(linkLikeTheme.typography.caption.fontSize).toBe(
			"8.666666666666666px",
		);
		expect(linkLikeTheme.typography.overline.textTransform).toBe("none");
	});

	it("入力欄とTabを公式単位から変換する", () => {
		expect(linkLikeTokens.input.width).toBe("234.3363037109375px");
		expect(linkLikeTokens.input.radius).toBe("50%");
		expect(linkLikeTokens.input.spriteBorder).toBe("22.666666666666664px");
		expect(linkLikeTokens.input.horizontalPadding).toBe("3.333333333333333px");
		expect(linkLikeTokens.tab.width).toBe("159.33333333333331px");
		expect(linkLikeTokens.tab.indicatorHeight).toBe("1.7142857142857144px");
		expect(linkLikeTokens.tab.compactHeight).toBe("27.333333333333332px");
		expect(linkLikeTokens.tab.compactItemWidth).toBe("50px");
		expect(linkLikeTokens.tab.compactOffHeight).toBe("22.333333333333332px");
		expect(linkLikeTokens.tab.compactSelectedBackground).toBe("#5e6d75");
	});

	it("Sliderの9-slice中央画素とhandle寸法を保持する", () => {
		expect(linkLikeTokens.gradient.sliderFill).toContain(
			"#64defd 2.333333333333333px",
		);
		expect(linkLikeTokens.gradient.sliderFill).toContain("#928aff");
		expect(linkLikeTokens.slider.thumbCoreWidth).toBe("16.666666666666664px");
		expect(linkLikeTokens.slider.thumbShadowOpacity).toBe(16 / 255);
	});

	it("共通RadioとDropdownを公式寸法へ変換する", () => {
		expect(linkLikeTokens.radio.size).toBe("20px");
		expect(linkLikeTokens.radio.fontSize).toBe("12px");
		expect(linkLikeTokens.radio.labelGap).toBe("12px");
		expect(linkLikeTokens.checkbox.size).toBe("15.333333333333332px");
		expect(linkLikeTokens.checkbox.labelGap).toBe("6px");
		expect(linkLikeTokens.selection.markClipPath).toContain("30.435% 52.174%");
		expect(linkLikeTokens.dropdown.width).toBe("73.33333333333333px");
		expect(linkLikeTokens.dropdown.height).toBe("20px");
		expect(linkLikeTokens.dropdown.textOutlineColor).toBe("#73a1fb");
		expect(linkLikeTokens.dropdown.textPaddingLeft).toBe("10px");
		expect(linkLikeTokens.dropdown.arrowRight).toBe("7px");
		expect(linkLikeTokens.dropdown.shadowOpacity).toBe(62 / 255);
		expect(linkLikeTokens.dropdown.checkSize).toBe("6.813333511352539px");
		expect(linkLikeTokens.dropdown.checkRight).toBe("4.803332964579264px");
		expect(linkLikeTokens.dropdown.checkImage).toContain(
			"data:image/png;base64,iVBOR",
		);
	});

	it("RhythmGameOptionToggleをMUI Switchへ割り当てる", () => {
		expect(linkLikeTokens.switch.width).toBe("33.33333333333333px");
		expect(linkLikeTokens.switch.height).toBe("20px");
		expect(linkLikeTokens.switch.thumbSize).toBe("16.666666666666664px");
		expect(linkLikeTokens.switch.thumbTravel).toBe("13.333333333333332px");
		expect(linkLikeTokens.switch.onBackground).toBe("#9b91ae");
		expect(linkLikeTokens.switch.offBackground).toBe("#d1d1d1");
		expect(linkLikeTokens.switch.transitionDurationMs).toBe(100);
	});

	it("Header AlertをMUI Snackbarへ割り当てる", () => {
		expect(linkLikeTokens.alert.top).toBe("270px");
		expect(linkLikeTokens.alert.width).toBe("346.66666666666663px");
		expect(linkLikeTokens.alert.height).toBe("73.33333333333333px");
		expect(linkLikeTokens.alert.fontSize).toBe("12px");
		expect(linkLikeTokens.color.alertBackground).toBe("rgb(105 99 101 / 80%)");
	});

	it("通常HeaderをMUI AppBarへ割り当てる", () => {
		expect(linkLikeTokens.header.height).toBe("53.33333333333333px");
		expect(linkLikeTokens.header.horizontalInset).toBe("10px");
		expect(linkLikeTokens.header.leftContentWidth).toBe("67.33333333333333px");
		expect(linkLikeTokens.header.playerInfoWidth).toBe("184.33333333333331px");
		expect(linkLikeTokens.header.rightContentWidth).toBe("72px");
		expect(linkLikeTheme.components?.MuiAppBar?.defaultProps?.color).toBe(
			"default",
		);
		expect(linkLikeTheme.components?.MuiAppBar?.defaultProps?.elevation).toBe(
			0,
		);
		expect(
			linkLikeTheme.components?.MuiToolbar?.defaultProps?.disableGutters,
		).toBe(true);
	});

	it("共通通知BadgeをMUI Badgeへ割り当てる", () => {
		expect(linkLikeTokens.badge.size).toBe("16px");
		expect(linkLikeTokens.badge.fontSize).toBe("11.666666666666666px");
		expect(linkLikeTokens.badge.image).toContain("data:image/png;base64");
	});

	it("FootPanelをMUI BottomNavigationへ割り当てる", () => {
		expect(linkLikeTokens.footer.height).toBe("53.33333333333333px");
		expect(linkLikeTokens.footer.separatorLeft).toBe("120px");
		expect(linkLikeTokens.footer.separatorRight).toBe("240px");
		expect(linkLikeTokens.footer.backLeft).toBe("46.5px");
		expect(linkLikeTokens.footer.menuLeft).toBe("130px");
		expect(linkLikeTokens.footer.homeLeft).toBe("287.5px");
		expect(linkLikeTokens.footer.menuLineTop).toBe("13.666666666666666px");
		expect(linkLikeTokens.footer.menuLineBottom).toBe("22.666666666666664px");
		expect(linkLikeTokens.gradient.footerMenu).toContain("#7cb4fe 50%");
	});

	it("CommonCarouselIndicatorをMUI Paginationへ割り当てる", () => {
		expect(linkLikeTokens.carousel.size).toBe("6.666666666666666px");
		expect(linkLikeTokens.carousel.spacing).toBe("6.666666666666666px");
		expect(linkLikeTokens.carousel.smallSize).toBe("5.333333333333333px");
		expect(linkLikeTokens.carousel.smallSpacing).toBe("4px");
		expect(linkLikeTokens.carousel.offImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.carousel.smallOnImage).toContain(
			"data:image/png;base64",
		);
	});

	it("LoadingAnimationと同じ式で8個のcircleを配置する", () => {
		const circles = createLoadingCircles();

		expect(circles).toHaveLength(8);
		expect(circles[0]?.x).toBeCloseTo(0);
		expect(circles[0]?.y).toBe(80);
		expect(circles[0]?.delaySeconds).toBe(0);
		expect(circles[2]?.x).toBeCloseTo(-80);
		expect(circles[2]?.y).toBeCloseTo(0);
		expect(circles[7]?.delaySeconds).toBe(7 / 8);
		expect(createLoadingIndicatorSvg()).toContain(
			'values="1;0;1" dur="2s" begin="0.875s"',
		);
	});
});
