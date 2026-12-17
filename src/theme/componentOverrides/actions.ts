import type { Components, Theme } from "@mui/material/styles";
import { schoolIdolStageTokens } from "../schoolIdolStageTokens";
import { linkLikeTokens } from "../tokens";
import { rhythmGameButtonStyle } from "./rhythmGameButton";

const interactionTransition = `${linkLikeTokens.interaction.fadeDurationMs}ms linear`;

export const actionOverrides = {
	MuiButton: {
		defaultProps: {
			disableElevation: true,
			variant: "contained",
		},
		styleOverrides: {
			root: {
				"&&&[data-rhythm-game]": rhythmGameButtonStyle,
				isolation: "isolate",
				position: "relative",
				width: linkLikeTokens.popup.buttonWidth,
				minWidth: linkLikeTokens.popup.buttonWidth,
				height: linkLikeTokens.popup.buttonHeight,
				padding: 0,
				border: 0,
				borderRadius: 0,
				background: "transparent",
				boxShadow: "none",
				"&::before": {
					content: '""',
					position: "absolute",
					zIndex: -1,
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					transition: `filter ${interactionTransition}`,
				},
				"&:hover": {
					boxShadow: "none",
				},
				"&:hover::before, &:focus::before": {
					filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
				},
				"&:active::before": {
					filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
				},
				"&&.Mui-disabled": {
					color: linkLikeTokens.color.disabledText,
					background: "transparent",
					opacity: 1,
					"&::before": {
						borderWidth: linkLikeTokens.popup.buttonNegativeBorderWidth,
						borderImageSource: linkLikeTokens.popup.buttonDisabledImage,
						borderImageSlice: linkLikeTokens.popup.buttonNegativeSlice,
					},
				},
				variants: [
					{
						props: { color: "primary", variant: "contained" },
						style: {
							background: "transparent",
							color: linkLikeTokens.color.white,
							"&::before": {
								borderWidth: linkLikeTokens.popup.buttonPositiveBorderWidth,
								borderImageSource: linkLikeTokens.popup.buttonPositiveImage,
								borderImageSlice: linkLikeTokens.popup.buttonPositiveSlice,
							},
						},
					},
					{
						props: { variant: "outlined" },
						style: {
							border: 0,
							background: "transparent",
							color: linkLikeTokens.color.text,
							"&::before": {
								borderWidth: linkLikeTokens.popup.buttonNegativeBorderWidth,
								borderImageSource: linkLikeTokens.popup.buttonNegativeImage,
								borderImageSlice: linkLikeTokens.popup.buttonNegativeSlice,
							},
							"&:hover": {
								border: 0,
								background: "transparent",
							},
						},
					},
					{
						props: { size: "small" },
						style: {
							width: linkLikeTokens.backButton.width,
							minWidth: linkLikeTokens.backButton.width,
							height: linkLikeTokens.backButton.height,
							color: linkLikeTokens.backButton.textColor,
							fontFamily: linkLikeTokens.backButton.fontFamily,
							fontSize: linkLikeTokens.backButton.fontSize,
							lineHeight: linkLikeTokens.backButton.lineHeight,
							"&::before": {
								borderWidth: linkLikeTokens.backButton.imageBorder,
								borderImageSource: linkLikeTokens.backButton.image,
								borderImageSlice: linkLikeTokens.backButton.imageSlice,
							},
							"&&.Mui-disabled": {
								color: linkLikeTokens.backButton.textColor,
								"&::before": {
									display: "none",
								},
							},
						},
					},
					{
						props: { size: "large" },
						style: {
							width: linkLikeTokens.commonButton.width,
							minWidth: linkLikeTokens.commonButton.width,
							height: linkLikeTokens.commonButton.height,
							color: linkLikeTokens.commonButton.textColor,
							fontFamily: linkLikeTokens.commonButton.fontFamily,
							fontSize: linkLikeTokens.commonButton.fontSize,
							lineHeight: linkLikeTokens.commonButton.lineHeight,
							"&::before": {
								borderWidth: linkLikeTokens.commonButton.imageBorder,
								borderImageSource: linkLikeTokens.commonButton.image,
								borderImageSlice: linkLikeTokens.commonButton.imageSlice,
							},
							"&&.Mui-disabled": {
								color: linkLikeTokens.commonButton.disabledTextColor,
							},
						},
					},
					{
						props: { variant: "text" },
						style: {
							width: schoolIdolStageTokens.button.width,
							minWidth: schoolIdolStageTokens.button.width,
							height: schoolIdolStageTokens.button.height,
							padding: `0 0 ${schoolIdolStageTokens.button.labelBottomPadding}`,
							background: "transparent",
							color: linkLikeTokens.color.manualText,
							fontFamily: schoolIdolStageTokens.button.fontFamily,
							fontSize: schoolIdolStageTokens.button.fontSize,
							fontWeight: schoolIdolStageTokens.button.fontWeight,
							lineHeight: linkLikeTokens.typography.notoSansLineHeight,
							"&::before": {
								borderWidth: schoolIdolStageTokens.button.borderWidth,
								borderImageSource: schoolIdolStageTokens.button.primaryImage,
								borderImageSlice: schoolIdolStageTokens.button.borderSlice,
							},
							"&:hover": {
								background: "transparent",
							},
							"&.MuiButton-sizeSmall": {
								width: schoolIdolStageTokens.button.compactWidth,
								minWidth: schoolIdolStageTokens.button.compactWidth,
							},
							"&.MuiButton-colorSecondary::before": {
								borderImageSource: schoolIdolStageTokens.button.secondaryImage,
							},
							"&.MuiButton-colorError::before": {
								borderImageSource: schoolIdolStageTokens.button.errorImage,
							},
							"&&.Mui-disabled": {
								color: linkLikeTokens.color.manualText,
								"&::before": {
									borderWidth: schoolIdolStageTokens.button.disabledBorderWidth,
									borderImageSource: schoolIdolStageTokens.button.disabledImage,
									borderImageSlice:
										schoolIdolStageTokens.button.disabledBorderSlice,
									filter: "none",
								},
							},
						},
					},
				],
			},
		},
	},
	MuiSlider: {
		styleOverrides: {
			root: {
				boxSizing: "content-box",
				width: linkLikeTokens.slider.width,
				height: linkLikeTokens.slider.trackHeight,
				padding: `${linkLikeTokens.slider.verticalPadding} 0`,
				borderRadius: 0,
				color: "transparent",
				"@media (pointer: coarse)": {
					padding: `${linkLikeTokens.slider.verticalPadding} 0`,
				},
				"&:not(.Mui-disabled):focus-within .MuiSlider-thumb": {
					filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
				},
				variants: [
					{
						props: { size: "small" },
						style: {
							height: linkLikeTokens.slider.smallTrackHeight,
							padding: `${linkLikeTokens.slider.smallVerticalPadding} 0`,
							"@media (pointer: coarse)": {
								padding: `${linkLikeTokens.slider.smallVerticalPadding} 0`,
							},
							"& .MuiSlider-rail": {
								height: linkLikeTokens.slider.smallTrackHeight,
								borderWidth: `0 ${linkLikeTokens.slider.smallSpriteBorder}`,
								borderImageSource: linkLikeTokens.slider.smallRailImage,
								borderImageSlice: linkLikeTokens.slider.smallSpriteSlice,
							},
							"& .MuiSlider-track": {
								height: linkLikeTokens.slider.smallTrackHeight,
								borderStyle: "solid",
								borderColor: "transparent",
								borderWidth: `0 ${linkLikeTokens.slider.smallSpriteBorder}`,
								borderImageSource: linkLikeTokens.slider.smallTrackImage,
								borderImageSlice: linkLikeTokens.slider.smallSpriteSlice,
							},
							"& .MuiSlider-thumb": {
								height: linkLikeTokens.slider.smallThumbHeight,
							},
						},
					},
				],
			},
			rail: {
				boxSizing: "border-box",
				height: linkLikeTokens.slider.trackHeight,
				borderRadius: 0,
				borderStyle: "solid",
				borderColor: "transparent",
				borderWidth: `0 ${linkLikeTokens.slider.spriteBorder}`,
				borderImageSource: linkLikeTokens.slider.railImage,
				borderImageSlice: linkLikeTokens.slider.spriteSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: 1,
				opacity: 1,
				background: "transparent",
			},
			track: {
				boxSizing: "border-box",
				height: linkLikeTokens.slider.trackHeight,
				borderRadius: 0,
				borderStyle: "solid",
				borderColor: "transparent",
				borderWidth: `0 ${linkLikeTokens.slider.spriteBorder}`,
				borderImageSource: linkLikeTokens.slider.trackImage,
				borderImageSlice: linkLikeTokens.slider.spriteSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: 1,
				background: "transparent",
				transition: `filter ${interactionTransition}, opacity ${interactionTransition}`,
			},
			thumb: {
				width: linkLikeTokens.slider.thumbWidth,
				height: linkLikeTokens.slider.thumbHeight,
				borderRadius: 0,
				background: `${linkLikeTokens.slider.thumbImage} center / 100% 100% no-repeat`,
				boxShadow: "none",
				transition: "none",
				"&::before": {
					display: "none",
				},
				"&:hover, &.Mui-focusVisible, &.Mui-active": {
					boxShadow: "none",
				},
				"&:hover": {
					filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
				},
				"&.Mui-active": {
					filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
				},
				"&.Mui-disabled": {
					backgroundImage: linkLikeTokens.slider.disabledThumbImage,
					filter: "none",
					opacity: linkLikeTokens.slider.disabledThumbOpacity,
				},
			},
		},
	},
} satisfies Components<Theme>;
