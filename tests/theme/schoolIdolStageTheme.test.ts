import { describe, expect, it } from "vitest";
import { actionOverrides } from "../../src/theme/componentOverrides/actions";
import { schoolIdolStageTokens } from "../../src/theme/schoolIdolStageTokens";

describe("5.1.0スクステUIテーマ", () => {
	it("APK由来の3色Buttonとdisabled状態をMUI text variantへ割り当てる", () => {
		const textVariant =
			actionOverrides.MuiButton.styleOverrides.root.variants.find(
				(variant) => variant.props.variant === "text",
			);

		expect(schoolIdolStageTokens.button).toEqual(
			expect.objectContaining({
				primaryColor: "#efc949",
				secondaryColor: "#49b3ef",
				errorColor: "#ef6049",
				disabledColor: "#d7dbdf",
			}),
		);
		expect(textVariant?.style).toEqual(
			expect.objectContaining({
				width: schoolIdolStageTokens.button.width,
				height: schoolIdolStageTokens.button.height,
				fontFamily: schoolIdolStageTokens.button.fontFamily,
				fontSize: schoolIdolStageTokens.button.fontSize,
				fontWeight: schoolIdolStageTokens.button.fontWeight,
				padding: `0 0 ${schoolIdolStageTokens.button.labelBottomPadding}`,
				"&::before": {
					borderWidth: schoolIdolStageTokens.button.borderWidth,
					borderImageSource: schoolIdolStageTokens.button.primaryImage,
					borderImageSlice: schoolIdolStageTokens.button.borderSlice,
				},
				"&.MuiButton-colorSecondary::before": {
					borderImageSource: schoolIdolStageTokens.button.secondaryImage,
				},
				"&.MuiButton-colorError::before": {
					borderImageSource: schoolIdolStageTokens.button.errorImage,
				},
				"&&.Mui-disabled": expect.objectContaining({
					"&::before": {
						borderWidth: schoolIdolStageTokens.button.disabledBorderWidth,
						borderImageSource: schoolIdolStageTokens.button.disabledImage,
						borderImageSlice: schoolIdolStageTokens.button.disabledBorderSlice,
						filter: "none",
					},
				}),
			}),
		);
	});
});
