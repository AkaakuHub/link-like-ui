import type { Components, Theme } from "@mui/material/styles";
import { linkLikeTokens } from "../tokens";

const interactionTransition = `${linkLikeTokens.interaction.fadeDurationMs}ms linear`;

export const actionOverrides = {
	MuiButton: {
		defaultProps: {
			disableElevation: true,
			variant: "contained",
		},
		styleOverrides: {
			root: {
				isolation: "isolate",
				position: "relative",
				width: linkLikeTokens.popup.buttonWidth,
				minWidth: linkLikeTokens.popup.buttonWidth,
				height: linkLikeTokens.popup.buttonHeight,
				border: 0,
				borderRadius: 0,
				background: "transparent",
				boxShadow: "none",
				transition: `filter ${interactionTransition}, opacity ${interactionTransition}`,
				"&::before": {
					content: '""',
					position: "absolute",
					zIndex: -1,
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
				},
				"&:hover": {
					boxShadow: "none",
					filter: `brightness(${linkLikeTokens.interaction.highlightBrightness})`,
				},
				"&:active": {
					filter: `brightness(${linkLikeTokens.interaction.pressedBrightness})`,
				},
				"&.Mui-disabled": {
					color: linkLikeTokens.color.disabledText,
					background: "transparent",
					opacity: linkLikeTokens.interaction.disabledOpacity,
					"&::before": {
						inset: linkLikeTokens.popup.buttonVisibleInset,
						border: 0,
						borderRadius: linkLikeTokens.popup.buttonVisibleRadius,
						borderImageSource: "none",
						background: linkLikeTokens.color.disabledBackground,
						boxShadow: `0 0 ${linkLikeTokens.popup.buttonShadowExtent} rgb(0 0 0 / ${linkLikeTokens.popup.buttonShadowOpacity})`,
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
				color: "transparent",
			},
			rail: {
				boxSizing: "border-box",
				height: linkLikeTokens.slider.trackHeight,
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
				borderStyle: "solid",
				borderColor: "transparent",
				borderWidth: `0 ${linkLikeTokens.slider.spriteBorder}`,
				borderImageSource: linkLikeTokens.slider.trackImage,
				borderImageSlice: linkLikeTokens.slider.spriteSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: 1,
				background: "transparent",
			},
			thumb: {
				width: linkLikeTokens.slider.thumbWidth,
				height: linkLikeTokens.slider.thumbHeight,
				background: `${linkLikeTokens.slider.thumbImage} center / 100% 100% no-repeat`,
				boxShadow: "none",
				"&::before": {
					display: "none",
				},
				"&:hover, &.Mui-focusVisible, &.Mui-active": {
					boxShadow: "none",
				},
			},
		},
	},
} satisfies Components<Theme>;
