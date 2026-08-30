import type { Components, Theme } from "@mui/material/styles";
import { schoolIdolStageTokens } from "../schoolIdolStageTokens";
import { linkLikeTokens } from "../tokens";

const interactionTransition = `${linkLikeTokens.interaction.fadeDurationMs}ms linear`;

export const schoolIdolStageComponentOverrides = {
	MuiButton: {
		defaultProps: {
			disableElevation: true,
			variant: "contained",
		},
		styleOverrides: {
			root: {
				isolation: "isolate",
				position: "relative",
				width: schoolIdolStageTokens.button.width,
				minWidth: schoolIdolStageTokens.button.width,
				height: schoolIdolStageTokens.button.height,
				padding: `0 0 ${schoolIdolStageTokens.button.labelBottomPadding}`,
				border: 0,
				borderRadius: 0,
				background: "transparent",
				boxShadow: "none",
				color: linkLikeTokens.color.manualText,
				fontFamily: schoolIdolStageTokens.button.fontFamily,
				fontSize: schoolIdolStageTokens.button.fontSize,
				fontWeight: schoolIdolStageTokens.button.fontWeight,
				lineHeight: linkLikeTokens.typography.notoSansLineHeight,
				"&::before": {
					content: '""',
					position: "absolute",
					zIndex: -1,
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: schoolIdolStageTokens.button.borderWidth,
					borderImageSource: schoolIdolStageTokens.button.primaryImage,
					borderImageSlice: schoolIdolStageTokens.button.borderSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					transition: `filter ${interactionTransition}`,
				},
				"&:hover": {
					background: "transparent",
					boxShadow: "none",
				},
				"&:hover::before, &:focus::before": {
					filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
				},
				"&:active::before": {
					filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
				},
				"&&.Mui-disabled": {
					background: "transparent",
					color: linkLikeTokens.color.manualText,
					opacity: 1,
					"&::before": {
						borderWidth: schoolIdolStageTokens.button.disabledBorderWidth,
						borderImageSource: schoolIdolStageTokens.button.disabledImage,
						borderImageSlice: schoolIdolStageTokens.button.disabledBorderSlice,
						filter: "none",
					},
				},
				variants: [
					{
						props: { size: "small" },
						style: {
							width: schoolIdolStageTokens.button.compactWidth,
							minWidth: schoolIdolStageTokens.button.compactWidth,
						},
					},
					{
						props: { color: "secondary", variant: "contained" },
						style: {
							background: "transparent",
							"&::before": {
								borderImageSource: schoolIdolStageTokens.button.secondaryImage,
							},
						},
					},
					{
						props: { color: "error", variant: "contained" },
						style: {
							background: "transparent",
							"&::before": {
								borderImageSource: schoolIdolStageTokens.button.errorImage,
							},
						},
					},
				],
			},
		},
	},
} satisfies Components<Theme>;
