import { describe, expect, it } from "vitest";
import { soundSettingsOverrides } from "../../src/theme/componentOverrides/soundSettings";
import { soundSettingsTheme } from "../../src/theme/createSoundSettingsTheme";
import { unityToCssLength } from "../../src/theme/scale";
import { soundSettingsTokens } from "../../src/theme/soundSettingsTokens";

function expectUnityLength(actual: unknown, unityPixels: number) {
	expect(actual).toBe(unityToCssLength(unityPixels));
}

describe("5.1.0サウンド設定テーマ", () => {
	it("Prefabのpopup、title、tab、view、footer寸法を保持する", () => {
		expectUnityLength(soundSettingsTokens.dialog.width, 1002);
		expectUnityLength(soundSettingsTokens.dialog.height, 1160);
		expectUnityLength(soundSettingsTokens.title.top, 38);
		expectUnityLength(soundSettingsTokens.title.left, 22);
		expectUnityLength(soundSettingsTokens.title.height, 64);
		expectUnityLength(soundSettingsTokens.title.fontSize, 46);
		expectUnityLength(soundSettingsTokens.master.top, 180);
		expectUnityLength(soundSettingsTokens.master.left, 64);
		expectUnityLength(soundSettingsTokens.master.width, 874);
		expectUnityLength(soundSettingsTokens.tabs.top, 300);
		expectUnityLength(soundSettingsTokens.tabs.left, 51);
		expectUnityLength(soundSettingsTokens.tabs.width, 900);
		expectUnityLength(soundSettingsTokens.tabs.height, 82);
		expectUnityLength(soundSettingsTokens.view.top, 356);
		expectUnityLength(soundSettingsTokens.view.height, 524);
		expect(soundSettingsTokens.view.background).toBe("rgb(247 248 248)");
		expectUnityLength(soundSettingsTokens.footer.width, 958);
		expectUnityLength(soundSettingsTokens.footer.height, 320);
		expectUnityLength(soundSettingsTokens.footer.buttonGap, 21);
	});

	it("CommonSliderViewとGridLayoutGroupの数値をMUIへ割り当てる", () => {
		expectUnityLength(soundSettingsTokens.settings.top, 396);
		expectUnityLength(soundSettingsTokens.settings.left, 81);
		expectUnityLength(soundSettingsTokens.settings.width, 840);
		expectUnityLength(soundSettingsTokens.settings.rowWidth, 880);
		expectUnityLength(soundSettingsTokens.settings.rowHeight, 90);
		expectUnityLength(soundSettingsTokens.row.titleWidth, 212);
		expectUnityLength(soundSettingsTokens.row.muteLeft, 212);
		expectUnityLength(soundSettingsTokens.row.muteRootHeight, 88);
		expectUnityLength(soundSettingsTokens.row.sliderLeft, 320);
		expectUnityLength(soundSettingsTokens.row.sliderWidth, 400);
		expectUnityLength(soundSettingsTokens.row.valueLeft, 768);
		expectUnityLength(soundSettingsTokens.row.valueWidth, 104);
		expect(soundSettingsTokens.row.muteOffImage).toContain(
			"data:image/png;base64",
		);
		expect(soundSettingsTokens.row.muteOnImage).toContain(
			"data:image/png;base64",
		);
	});

	it("画面別テーマでも共通popupのanimationとButtonを保持する", () => {
		expect(
			soundSettingsTheme.components?.MuiDialog?.defaultProps,
		).toMatchObject({
			maxWidth: false,
			transitionDuration: {
				enter: 100.00000149011612,
				exit: 150.00000596046448,
			},
		});
		expect(
			soundSettingsTheme.components?.MuiDialog?.styleOverrides,
		).toBeDefined();
		expect(
			soundSettingsTheme.components?.MuiButton?.styleOverrides,
		).toBeDefined();
		expect(
			soundSettingsOverrides.MuiDialogActions.styleOverrides.root.gap,
		).toBe(soundSettingsTokens.footer.buttonGap);
	});
});
