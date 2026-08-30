import { describe, expect, it } from "vitest";
import { actionOverrides } from "../../src/theme/componentOverrides/actions";
import { dialogOverrides } from "../../src/theme/componentOverrides/dialogs";
import { feedbackOverrides } from "../../src/theme/componentOverrides/feedback";
import { formOverrides } from "../../src/theme/componentOverrides/forms";
import { foundationOverrides } from "../../src/theme/componentOverrides/foundation";
import { navigationOverrides } from "../../src/theme/componentOverrides/navigation";
import {
	createLinkLikeTheme,
	linkLikeTheme,
} from "../../src/theme/createLinkLikeTheme";
import {
	createLoadingCircles,
	createLoadingFadeAnimation,
	createLoadingIndicatorSvg,
} from "../../src/theme/loading";
import { unityToCssLength } from "../../src/theme/scale";
import { linkLikeTokens } from "../../src/theme/tokens";

function expectUnityLength(actual: unknown, unityPixels: number) {
	expect(actual).toBe(unityToCssLength(unityPixels));
}

describe("5.1.0共通UIテーマ", () => {
	it("画面別overrideを加えても共通component設定を保持する", () => {
		const screenTheme = createLinkLikeTheme({
			components: {
				MuiDialog: {
					defaultProps: {
						fullWidth: true,
					},
				},
			},
		});

		expect(screenTheme.components?.MuiDialog?.defaultProps).toMatchObject({
			fullWidth: true,
			transitionDuration:
				linkLikeTheme.components?.MuiDialog?.defaultProps?.transitionDuration,
		});
		expect(screenTheme.components?.MuiDialog?.styleOverrides).toBeDefined();
		expect(screenTheme.components?.MuiButtonBase?.defaultProps).toEqual({
			disableRipple: true,
		});
	});

	it("CanvasScalerの1080幅を共通画面部品へ公開する", () => {
		expectUnityLength(linkLikeTokens.canvas.width, 1080);
	});

	it("PopupとButtonの公式値をMUI overrideへ公開する", () => {
		expect(linkLikeTheme.typography.fontFamily).toBe(
			'"Noto Sans JP", sans-serif',
		);
		expect(linkLikeTheme.transitions.duration.shortest).toBe(100);
		expectUnityLength(linkLikeTokens.popup.width, 1008);
		expectUnityLength(linkLikeTokens.popup.layoutTopPadding, 20);
		expectUnityLength(linkLikeTokens.popup.layoutGap, 40);
		expect(linkLikeTokens.popup.backgroundImage).toContain(
			"data:image/png;base64",
		);
		expectUnityLength(linkLikeTokens.popup.backgroundBorderTop, 136);
		expectUnityLength(linkLikeTokens.popup.backgroundBorderBottom, 88);
		expect(linkLikeTokens.popup.backgroundSlice).toBe("136 0 88 0 fill");
		expectUnityLength(linkLikeTokens.popup.contentBorder, 28);
		expect(linkLikeTokens.popup.contentImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.popup.contentSlice).toBe("28 fill");
		expectUnityLength(linkLikeTokens.popup.buttonWidth, 428);
		expectUnityLength(linkLikeTokens.popup.buttonHeight, 158);
		expect(linkLikeTokens.popup.buttonDisabledImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.popup.buttonPositiveImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.popup.buttonPositiveBorderWidth).toBe(
			`${unityToCssLength(46)} ${unityToCssLength(56)}`,
		);
		expect(linkLikeTokens.popup.buttonPositiveSlice).toBe("46 56 46 56 fill");
		expect(linkLikeTokens.popup.buttonNegativeImage).toContain(
			"data:image/png;base64",
		);
		expectUnityLength(linkLikeTokens.popup.buttonNegativeBorderWidth, 56);
		expect(linkLikeTokens.popup.buttonNegativeSlice).toBe("56 fill");
		expect(linkLikeTokens.popup.backdropOpacity).toBe(0.6666666865348816);
		expect(linkLikeTokens.popup.initialScale).toBe(0.2);
		expect(linkLikeTokens.popup.fadeOpenSeconds).toBe(0.10000000149011612);
		expect(linkLikeTokens.popup.scaleCloseSeconds).toBe(0.15000000596046448);
		expectUnityLength(linkLikeTokens.popup.titleWidth, 896);
		expectUnityLength(linkLikeTokens.popup.footerWidth, 1080);
		expectUnityLength(linkLikeTokens.popup.buttonGap, 22);
		expect(dialogOverrides.MuiDialogActions.styleOverrides.root.gap).toBe(
			linkLikeTokens.popup.buttonGap,
		);
		expect(
			dialogOverrides.MuiDialogActions.styleOverrides.root.alignItems,
		).toBe("flex-start");
		expect(dialogOverrides.MuiDialogActions.defaultProps.disableSpacing).toBe(
			true,
		);
		expectUnityLength(linkLikeTokens.scrollbar.size, 8);
		expectUnityLength(linkLikeTokens.scrollbar.border, 8);
		expect(linkLikeTokens.scrollbar.image).toContain("data:image/png;base64");
		expect(linkLikeTokens.scrollbar.slice).toBe("8 0 8 0 fill");
		expect(
			foundationOverrides.MuiCssBaseline.styleOverrides["*::-webkit-scrollbar"],
		).toEqual({
			width: linkLikeTokens.scrollbar.size,
			height: linkLikeTokens.scrollbar.size,
		});
		expectUnityLength(linkLikeTokens.backButton.width, 253.8000030517578);
		expectUnityLength(linkLikeTokens.backButton.height, 100);
		expectUnityLength(linkLikeTokens.backButton.fontSize, 32);
		expect(linkLikeTokens.backButton.fontFamily).toBe('"Arial", sans-serif');
		expect(linkLikeTokens.backButton.image).toContain("data:image/png;base64");
		expectUnityLength(linkLikeTokens.backButton.imageBorder, 10);
		expect(linkLikeTokens.backButton.imageSlice).toBe("10 fill");
		expectUnityLength(linkLikeTokens.commonButton.width, 598);
		expectUnityLength(linkLikeTokens.commonButton.height, 158);
		expectUnityLength(linkLikeTokens.commonButton.fontSize, 36);
		expect(linkLikeTokens.commonButton.fontFamily).toBe('"Arial", sans-serif');
		expect(linkLikeTokens.commonButton.textColor).toBe("#5e6d75");
		expect(linkLikeTokens.commonButton.disabledTextColor).toBe(
			"rgb(94 109 117 / 0.501960813999176)",
		);
		expect(
			actionOverrides.MuiButton.styleOverrides.root.variants,
		).toContainEqual(
			expect.objectContaining({
				props: { size: "large" },
				style: expect.objectContaining({
					width: linkLikeTokens.commonButton.width,
					height: linkLikeTokens.commonButton.height,
					color: linkLikeTokens.commonButton.textColor,
				}),
			}),
		);
	});

	it("ColorTintの比率をbyte値から保持する", () => {
		expect(linkLikeTheme.palette.primary.main).toBe("#7bb3fd");
		expect(linkLikeTokens.interaction.highlightBrightness).toBe(245 / 255);
		expect(linkLikeTokens.interaction.pressedBrightness).toBe(200 / 255);
		expect(linkLikeTokens.interaction.disabledOpacity).toBe(128 / 255);
	});

	it("Typographyを共通popupの文字階層へ割り当てる", () => {
		expect(linkLikeTokens.typography.notoSansLineHeight).toBe(1.448);
		expect(linkLikeTokens.typography.poppinsLineHeight).toBe(1.5);
		expect(linkLikeTheme.typography.body1.lineHeight).toBe(1.448);
		expectUnityLength(linkLikeTheme.typography.h1.fontSize, 46);
		expectUnityLength(linkLikeTheme.typography.h2.fontSize, 44);
		expectUnityLength(linkLikeTheme.typography.body1.fontSize, 36);
		expectUnityLength(linkLikeTheme.typography.caption.fontSize, 26);
		expect(linkLikeTheme.typography.overline.textTransform).toBe("none");
	});

	it("入力欄とTabを公式単位から変換する", () => {
		expectUnityLength(linkLikeTokens.input.width, 703.0089111328125);
		expect(linkLikeTokens.input.radius).toBe("50%");
		expectUnityLength(linkLikeTokens.input.spriteBorder, 68);
		expect(linkLikeTokens.input.spriteImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.input.disabledSpriteImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.input.disabledOpacity).toBe(128 / 255);
		expect(linkLikeTokens.input.spriteSlice).toBe("68 fill");
		expectUnityLength(linkLikeTokens.input.horizontalPadding, 10);
		expect(linkLikeTokens.input.fontFamily).toBe('"Arial", sans-serif');
		expect(linkLikeTokens.input.lineHeight).toBe(1.14990234375);
		expect(linkLikeTokens.input.placeholderFontFamily).toBe(
			'"Noto Sans JP", sans-serif',
		);
		expect(
			formOverrides.MuiOutlinedInput.styleOverrides.input["&:-webkit-autofill"],
		).toEqual({
			WebkitBackgroundClip: "text",
			WebkitTextFillColor: linkLikeTokens.color.inputText,
			caretColor: linkLikeTokens.color.inputText,
		});
		expectUnityLength(linkLikeTokens.tab.rootWidth, 958);
		expectUnityLength(linkLikeTokens.tab.width, 478);
		expect(linkLikeTokens.tab.baseImage).toContain("data:image/png;base64");
		expectUnityLength(linkLikeTokens.tab.baseBorder, 8);
		expect(linkLikeTokens.tab.baseSlice).toBe("0 8 0 8 fill");
		expectUnityLength(linkLikeTokens.tab.itemGap, 2);
		expect(linkLikeTokens.tab.offImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.tab.disabledImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.tab.onImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.tab.offSlice).toBe("0 2 0 2 fill");
		expect(linkLikeTokens.tab.dividerSlice).toBe("4 0 4 0 fill");
		expectUnityLength(linkLikeTokens.tab.compactHeight, 82);
		expectUnityLength(linkLikeTokens.tab.compactWidth, 900);
		expectUnityLength(linkLikeTokens.tab.compactItemWidth, 150);
		expectUnityLength(linkLikeTokens.tab.compactLabelBottomPadding, 16);
		expectUnityLength(linkLikeTokens.tab.compactOffHeight, 67);
		expectUnityLength(linkLikeTokens.tab.compactOffTop, (82 - 67) / 2);
		expectUnityLength(linkLikeTokens.tab.dividerWidth, 1);
		expectUnityLength(linkLikeTokens.tab.betweenDividerWidth, 1 + 2);
		expectUnityLength(linkLikeTokens.tab.betweenDividerRight, -2);
		expect(
			navigationOverrides.MuiTab.styleOverrides.root[
				"&:not(:last-of-type)::after"
			],
		).toEqual({
			right: linkLikeTokens.tab.betweenDividerRight,
			width: linkLikeTokens.tab.betweenDividerWidth,
		});
		expect(linkLikeTokens.tab.compactOffImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.tab.compactOnImage).toContain(
			"data:image/png;base64",
		);
		expectUnityLength(linkLikeTokens.tab.compactDisabledBorder, 10);
		expect(linkLikeTokens.tab.compactDisabledSlice).toBe("10 fill");
		expect(linkLikeTokens.tab.compactDisabledImage).toContain(
			"data:image/png;base64",
		);
	});

	it("Sliderの9-slice中央画素とhandle寸法を保持する", () => {
		expectUnityLength(linkLikeTokens.slider.rootHeight, 88);
		expectUnityLength(linkLikeTokens.slider.verticalPadding, (88 - 12) / 2);
		expectUnityLength(linkLikeTokens.slider.spriteBorder, 7);
		expectUnityLength(linkLikeTokens.slider.smallRootHeight, 64);
		expectUnityLength(linkLikeTokens.slider.smallTrackHeight, 30);
		expectUnityLength(linkLikeTokens.slider.smallVerticalPadding, 17);
		expectUnityLength(linkLikeTokens.slider.smallSpriteBorder, 15);
		expect(linkLikeTokens.slider.smallSpriteSlice).toBe("0 15 0 15 fill");
		expect(linkLikeTokens.slider.smallRailImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.slider.smallTrackImage).toContain(
			"data:image/png;base64",
		);
		expectUnityLength(linkLikeTokens.slider.smallThumbHeight, 48);
		expect(linkLikeTokens.slider.spriteSlice).toBe("0 7 0 7 fill");
		expect(linkLikeTokens.slider.railImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.slider.trackImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.slider.thumbImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.slider.disabledThumbImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.slider.disabledThumbOpacity).toBe(128 / 255);
		expectUnityLength(linkLikeTokens.slider.thumbWidth, 76);
		expectUnityLength(linkLikeTokens.slider.thumbHeight, 64);
		expect(
			actionOverrides.MuiSlider.styleOverrides.root["@media (pointer: coarse)"],
		).toEqual({
			padding: `${linkLikeTokens.slider.verticalPadding} 0`,
		});
		expect(
			actionOverrides.MuiSlider.styleOverrides.root.variants,
		).toContainEqual(
			expect.objectContaining({
				props: { size: "small" },
				style: expect.objectContaining({
					"@media (pointer: coarse)": {
						padding: `${linkLikeTokens.slider.smallVerticalPadding} 0`,
					},
				}),
			}),
		);
	});

	it("共通RadioとDropdownを公式寸法へ変換する", () => {
		expect(linkLikeTokens.color.selectionDisabledText).toBe("#d0dfe8");
		expect(linkLikeTokens.color.white).toBe("#ffffff");
		expectUnityLength(linkLikeTokens.radio.size, 60);
		expect(linkLikeTokens.radio.offImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.radio.onImage).toContain("data:image/png;base64");
		expectUnityLength(linkLikeTokens.radio.fontSize, 36);
		expectUnityLength(linkLikeTokens.radio.labelGap, 36);
		expectUnityLength(linkLikeTokens.radio.disabledSize, 64);
		expectUnityLength(linkLikeTokens.radio.disabledBorder, 10);
		expect(linkLikeTokens.radio.disabledSlice).toBe("10 fill");
		expectUnityLength(linkLikeTokens.radio.smallSize, 50);
		expectUnityLength(linkLikeTokens.radio.smallFontSize, 30);
		expectUnityLength(linkLikeTokens.radio.smallLabelGap, 20);
		expect(linkLikeTokens.radio.smallOffImage).not.toBe(
			linkLikeTokens.radio.offImage,
		);
		expectUnityLength(linkLikeTokens.checkbox.size, 46);
		expectUnityLength(linkLikeTokens.checkbox.disabledSize, 64);
		expect(linkLikeTokens.checkbox.offImage).toBe(
			linkLikeTokens.radio.offImage,
		);
		expect(linkLikeTokens.checkbox.onImage).toBe(linkLikeTokens.radio.onImage);
		expectUnityLength(linkLikeTokens.checkbox.labelGap, 18);
		expectUnityLength(linkLikeTokens.dropdown.width, 220);
		expectUnityLength(linkLikeTokens.dropdown.height, 60);
		expect(linkLikeTokens.dropdown.textOutlineColor).toBe("#73a1fb");
		expectUnityLength(linkLikeTokens.dropdown.textPaddingLeft, 30);
		expectUnityLength(linkLikeTokens.dropdown.arrowRight, 21);
		expectUnityLength(linkLikeTokens.dropdown.arrowSize, 20);
		expectUnityLength(linkLikeTokens.dropdown.menuGap, 20);
		expectUnityLength(linkLikeTokens.dropdown.menuRightInset, 6);
		expect(formOverrides.MuiSelect.defaultProps.MenuProps).toMatchObject({
			anchorOrigin: { vertical: "bottom", horizontal: "right" },
			transformOrigin: { vertical: "top", horizontal: "right" },
			marginThreshold: 0,
		});
		expect(linkLikeTokens.dropdown.arrowImage).toContain(
			"data:image/png;base64",
		);
		expect(linkLikeTokens.interaction.commonTogglePressedScale).toBe(
			0.949999988079071,
		);
		expect(linkLikeTokens.interaction.commonTogglePressDurationMs).toBe(
			0.0833333358168602 * 1000,
		);
		expect(linkLikeTokens.interaction.commonTogglePressEasing).toBe(
			"cubic-bezier(0.3333333333333333, 0, 0.6666666666666666, 1)",
		);
		expect(formOverrides.MuiMenu.styleOverrides.paper.boxShadow).toBe("none");
		expect(
			formOverrides.MuiMenu.styleOverrides.paper["&::-webkit-scrollbar"],
		).toEqual({ display: "none" });
		expect(formOverrides.MuiMenu.defaultProps.transitionDuration).toBe(0);
		expectUnityLength(linkLikeTokens.dropdown.checkSize, 20.440000534057617);
		expectUnityLength(
			linkLikeTokens.dropdown.checkRight,
			24.6299991607666 - 20.440000534057617 / 2,
		);
		expect(linkLikeTokens.dropdown.checkImage).toContain(
			"data:image/png;base64,iVBOR",
		);
		expectUnityLength(linkLikeTokens.dropdown.disabledBorder, 10);
		expect(linkLikeTokens.dropdown.disabledSlice).toBe("10 fill");
		expect(linkLikeTokens.dropdown.disabledImage).toContain(
			"data:image/png;base64",
		);
	});

	it("RhythmGameOptionToggleをMUI Switchへ割り当てる", () => {
		expectUnityLength(linkLikeTokens.switch.width, 100);
		expectUnityLength(linkLikeTokens.switch.height, 60);
		expectUnityLength(linkLikeTokens.switch.thumbSize, 50);
		expectUnityLength(linkLikeTokens.switch.thumbTravel, 40);
		expect(linkLikeTokens.switch.onBackground).toBe("#9b91ae");
		expect(linkLikeTokens.switch.offBackground).toBe("#d1d1d1");
		expect(linkLikeTokens.switch.disabledOnBackground).toBe("#7a7288");
		expect(linkLikeTokens.switch.disabledOffBackground).toBe("#a4a4a4");
		expect(linkLikeTokens.switch.disabledOpacity).toBe(128 / 255);
		expect(linkLikeTokens.switch.transitionDurationMs).toBe(100);
		expect(linkLikeTokens.switch.transitionEasing).toBe(
			"cubic-bezier(0.3333333333333333, 0.6666666666666666, 0.6666666666666666, 1)",
		);
		expect(formOverrides.MuiSwitch.styleOverrides.thumb.border).toBe(0);
	});

	it("Header AlertをMUI Snackbarへ割り当てる", () => {
		expectUnityLength(linkLikeTokens.alert.top, 810);
		expectUnityLength(linkLikeTokens.alert.width, 1040);
		expectUnityLength(linkLikeTokens.alert.height, 220);
		expectUnityLength(linkLikeTokens.alert.fontSize, 36);
		expect(linkLikeTokens.color.alertBackground).toBe("rgb(105 99 101 / 80%)");
	});

	it("通常HeaderをMUI AppBarへ割り当てる", () => {
		expectUnityLength(linkLikeTokens.header.height, 160);
		expectUnityLength(linkLikeTokens.header.horizontalInset, 30);
		expectUnityLength(linkLikeTokens.header.leftContentWidth, 202);
		expectUnityLength(linkLikeTokens.header.playerInfoWidth, 553);
		expectUnityLength(linkLikeTokens.header.rightContentWidth, 216);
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
		expectUnityLength(linkLikeTokens.badge.size, 48);
		expectUnityLength(linkLikeTokens.badge.inset, 16);
		expect(feedbackOverrides.MuiBadge.styleOverrides.badge.inset).toBe(
			`${linkLikeTokens.badge.inset} ${linkLikeTokens.badge.inset} auto auto`,
		);
		expect(feedbackOverrides.MuiBadge.styleOverrides.badge.transition).toBe(
			"none",
		);
		expectUnityLength(linkLikeTokens.badge.fontSize, 35);
		expect(linkLikeTokens.badge.image).toContain("data:image/png;base64");
	});

	it("FootPanelをMUI BottomNavigationへ割り当てる", () => {
		expectUnityLength(linkLikeTokens.footer.height, 160);
		expect(linkLikeTokens.footer.backgroundImage).toContain(
			"data:image/png;base64",
		);
		expectUnityLength(linkLikeTokens.footer.backgroundBorderTop, 80);
		expectUnityLength(linkLikeTokens.footer.backgroundBorderRight, 60);
		expect(linkLikeTokens.footer.backgroundBorderBottom).toBe(0);
		expectUnityLength(linkLikeTokens.footer.backgroundBorderLeft, 60);
		expect(linkLikeTokens.footer.backgroundSlice).toBe("80 60 0 60 fill");
		expectUnityLength(
			linkLikeTokens.footer.backgroundTopOutset,
			21.999984741210938,
		);
		expect(linkLikeTokens.footer.separatorColor).toBe("#e4e7e7");
		expectUnityLength(linkLikeTokens.footer.separatorLeft, 540 - 179 - 2 / 2);
		expectUnityLength(linkLikeTokens.footer.separatorRight, 540 + 181 - 2 / 2);
		expectUnityLength(linkLikeTokens.footer.backLeft, 540 - 358.5 - 84 / 2);
		expect(linkLikeTokens.footer.backImage).toContain("data:image/png;base64");
		expectUnityLength(linkLikeTokens.footer.menuLeft, 540 - 300 / 2);
		expectUnityLength(linkLikeTokens.footer.homeLeft, 540 + 361.5 - 78 / 2);
		expect(linkLikeTokens.footer.homeImage).toContain("data:image/png;base64");
		expectUnityLength(linkLikeTokens.footer.menuLineTop, 112 / 2 - 12 - 6 / 2);
		expectUnityLength(
			linkLikeTokens.footer.menuLineBottom,
			112 / 2 + 15 - 6 / 2,
		);
		expect(linkLikeTokens.footer.menuLineImage).toContain(
			"data:image/png;base64",
		);
	});

	it("CommonCarouselIndicatorをMUI Paginationへ割り当てる", () => {
		expect(navigationOverrides.MuiPagination.defaultProps.boundaryCount).toBe(
			Number.MAX_SAFE_INTEGER,
		);
		expectUnityLength(linkLikeTokens.carousel.size, 20);
		expectUnityLength(linkLikeTokens.carousel.spacing, 20);
		expectUnityLength(linkLikeTokens.carousel.smallSize, 16);
		expectUnityLength(linkLikeTokens.carousel.smallSpacing, 12);
		expect(linkLikeTokens.carousel.offImage).toContain("data:image/png;base64");
		expect(linkLikeTokens.carousel.smallOnImage).toContain(
			"data:image/png;base64",
		);
	});

	it("LoadingAnimationと同じ式で8個のcircleを配置する", () => {
		const circles = createLoadingCircles();
		const fade = createLoadingFadeAnimation();

		expect(circles).toHaveLength(8);
		expect(circles[0]?.x).toBe(80);
		expect(circles[0]?.y).toBe(-0);
		expect(circles[0]?.delaySeconds).toBe(0);
		expect(circles[1]?.x).toBe(56.56854248046875);
		expect(circles[1]?.y).toBe(-56.56854248046875);
		expect(circles[2]?.x).toBe(-0.000003496911176625872);
		expect(circles[2]?.y).toBe(-80);
		expect(circles[7]?.delaySeconds).toBe(7 / 8);
		expect(fade).toEqual({
			values: "1;0;1",
			durationSeconds: 2,
			keyTimes: "0;0.5;1",
			keySplines:
				"0.3333333333333333 0.6666666666666666 0.6666666666666666 1;0.3333333333333333 0 0.6666666666666666 0.3333333333333333",
		});
		const loadingSvg = createLoadingIndicatorSvg();
		expect(loadingSvg).toContain('x="160" y="80"');
		expect(loadingSvg).toContain('begin="0.875s" calcMode="spline"');
		expect(loadingSvg.match(/<image /g)).toHaveLength(9);
		expect(loadingSvg).toContain('width="64" height="64"');
		expect(loadingSvg).not.toContain("radialGradient");
		expect(linkLikeTokens.loading.rootSize).toBe(0);
		expectUnityLength(linkLikeTokens.loading.indicatorSize, 218);
		expectUnityLength(linkLikeTokens.loading.indicatorLeft, -109);
		expectUnityLength(linkLikeTokens.loading.indicatorTop, -197);
		expect(linkLikeTokens.loading.text).toBe("Now Loading...");
		expectUnityLength(linkLikeTokens.loading.textLeft, -300);
		expectUnityLength(linkLikeTokens.loading.textTop, 48);
		expectUnityLength(linkLikeTokens.loading.textWidth, 600);
		expectUnityLength(linkLikeTokens.loading.textHeight, 80);
		expectUnityLength(linkLikeTokens.loading.textFontSize, 48);
	});
});
