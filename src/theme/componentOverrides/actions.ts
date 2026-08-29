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
					inset: linkLikeTokens.popup.buttonVisibleInset,
					borderRadius: linkLikeTokens.popup.buttonVisibleRadius,
					boxShadow: `0 0 ${linkLikeTokens.popup.buttonShadowExtent} rgb(0 0 0 / ${linkLikeTokens.popup.buttonShadowOpacity})`,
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
						background: linkLikeTokens.color.disabledBackground,
					},
				},
				variants: [
					{
						props: { color: "primary", variant: "contained" },
						style: {
							background: "transparent",
							color: linkLikeTokens.color.white,
							"&::before": {
								background: linkLikeTokens.gradient.positiveButton,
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
								background: linkLikeTokens.color.white,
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
				height: linkLikeTokens.slider.trackHeight,
				borderRadius: linkLikeTokens.slider.trackHeight,
				opacity: 1,
				background: linkLikeTokens.gradient.sliderRail,
			},
			track: {
				height: linkLikeTokens.slider.trackHeight,
				border: 0,
				borderRadius: linkLikeTokens.slider.trackHeight,
				background: linkLikeTokens.gradient.sliderFill,
			},
			thumb: {
				width: linkLikeTokens.slider.thumbWidth,
				height: linkLikeTokens.slider.thumbHeight,
				backgroundColor: "transparent",
				boxShadow: "none",
				"&::before": {
					width: linkLikeTokens.slider.thumbCoreWidth,
					height: linkLikeTokens.slider.thumbCoreHeight,
					borderRadius: "50%",
					backgroundColor: linkLikeTokens.color.white,
					boxShadow: `0 0 ${linkLikeTokens.slider.thumbShadowExtent} rgb(0 0 0 / ${linkLikeTokens.slider.thumbShadowOpacity})`,
				},
				"&:hover, &.Mui-focusVisible, &.Mui-active": {
					boxShadow: "none",
				},
			},
		},
	},
} satisfies Components<Theme>;
