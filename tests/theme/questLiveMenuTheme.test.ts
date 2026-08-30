import { describe, expect, it } from "vitest";
import { questLiveMenuOverrides } from "../../src/theme/componentOverrides/questLiveMenu";
import { questLiveMenuTheme } from "../../src/theme/createQuestLiveMenuTheme";
import { questLiveMenuTokens } from "../../src/theme/questLiveMenuTokens";
import { unityToCssLength } from "../../src/theme/scale";

describe("5.1.0スクステ一時停止メニューテーマ", () => {
	it("Prefabのroot、区切り線、Button配置をMUIへ変換する", () => {
		expect(
			questLiveMenuTheme.components?.MuiDialog?.defaultProps,
		).toMatchObject({
			hideBackdrop: true,
			maxWidth: false,
		});
		expect(questLiveMenuTokens.dialog).toMatchObject({
			width: unityToCssLength(1058),
			height: unityToCssLength(1518),
			backgroundBorderWidth: unityToCssLength(190),
			backgroundSlice: "190 fill",
		});
		expect(questLiveMenuTokens.line).toMatchObject({
			left: unityToCssLength(79),
			width: unityToCssLength(900),
			height: unityToCssLength(6),
			firstTop: unityToCssLength(144),
			secondTop: unityToCssLength(904),
		});
		expect(questLiveMenuTokens.menuButtons).toMatchObject({
			top: unityToCssLength(597),
			left: unityToCssLength(127),
			width: unityToCssLength(804),
			gap: unityToCssLength(44),
			settingsTop: unityToCssLength(747),
			settingsLeft: unityToCssLength(339),
		});
		expect(
			questLiveMenuOverrides.MuiDialogActions.styleOverrides.root,
		).toMatchObject({
			top: unityToCssLength(999.1500854492188),
			left: unityToCssLength(265),
			width: unityToCssLength(528),
			gap: unityToCssLength(38),
		});
	});
});
