import { describe, expect, it } from "vitest";
import { schoolIdolStageComponentOverrides } from "../../src/theme/componentOverrides/schoolIdolStage";
import { schoolIdolStageTheme } from "../../src/theme/createSchoolIdolStageTheme";
import { unityToCssLength } from "../../src/theme/scale";
import { schoolIdolStageTokens } from "../../src/theme/schoolIdolStageTokens";

describe("5.1.0スクステUIテーマ", () => {
	it("ポーズ画面の3色Buttonとdisabled状態をMUI colorへ割り当てる", () => {
		expect(schoolIdolStageTheme.palette.primary.main).toBe("#efc949");
		expect(schoolIdolStageTheme.palette.secondary.main).toBe("#49b3ef");
		expect(schoolIdolStageTheme.palette.error.main).toBe("#ef6049");
		expect(schoolIdolStageComponentOverrides.MuiButton.defaultProps).toEqual({
			disableElevation: true,
			variant: "contained",
		});
		expect(
			schoolIdolStageComponentOverrides.MuiButton.styleOverrides.root,
		).toEqual(
			expect.objectContaining({
				width: unityToCssLength(528),
				height: unityToCssLength(122),
				fontSize: unityToCssLength(40),
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontWeight: 800,
				padding: `0 0 ${unityToCssLength(18)}`,
			}),
		);
		expect(
			schoolIdolStageComponentOverrides.MuiButton.styleOverrides.root.variants,
		).toContainEqual({
			props: { size: "small" },
			style: {
				width: unityToCssLength(380),
				minWidth: unityToCssLength(380),
			},
		});
		expect(
			schoolIdolStageComponentOverrides.MuiButton.styleOverrides.root[
				"&::before"
			],
		).toEqual(
			expect.objectContaining({
				borderWidth: schoolIdolStageTokens.button.borderWidth,
				borderImageSource: schoolIdolStageTokens.button.primaryImage,
				borderImageSlice: "28 28 40 28 fill",
			}),
		);
		expect(
			schoolIdolStageComponentOverrides.MuiButton.styleOverrides.root.variants,
		).toContainEqual(
			expect.objectContaining({
				props: { color: "secondary", variant: "contained" },
				style: expect.objectContaining({
					"&::before": {
						borderImageSource: schoolIdolStageTokens.button.secondaryImage,
					},
				}),
			}),
		);
		expect(
			schoolIdolStageComponentOverrides.MuiButton.styleOverrides.root.variants,
		).toContainEqual(
			expect.objectContaining({
				props: { color: "error", variant: "contained" },
				style: expect.objectContaining({
					"&::before": {
						borderImageSource: schoolIdolStageTokens.button.errorImage,
					},
				}),
			}),
		);
		expect(
			schoolIdolStageComponentOverrides.MuiButton.styleOverrides.root[
				"&&.Mui-disabled"
			]["&::before"],
		).toEqual(
			expect.objectContaining({
				borderWidth: unityToCssLength(16),
				borderImageSource: schoolIdolStageTokens.button.disabledImage,
				borderImageSlice: "16 fill",
			}),
		);
	});
});
