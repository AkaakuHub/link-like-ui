import type { Components, Theme } from "@mui/material/styles";
import {
	createDialogOpacityKeyframes,
	createDialogScaleKeyframes,
} from "../dialogAnimation";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import { rhythmGameOptionTokens } from "../rhythmGameOptionTokens";

const tokens = rhythmGameOptionTokens;
const dialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	tokens.popup.scaleOpenSeconds,
	tokens.popup.initialScale,
);
const dialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	tokens.popup.scaleCloseSeconds,
	tokens.popup.initialScale,
);
const dialogFadeOpenKeyframes = createDialogOpacityKeyframes(
	"open",
	tokens.popup.fadeOpenSeconds,
);
const dialogFadeCloseKeyframes = createDialogOpacityKeyframes(
	"close",
	tokens.popup.fadeCloseSeconds,
);

export const rhythmGameOptionComponentOverrides = {
	MuiDialog: {
		defaultProps: {
			maxWidth: false,
		},
		styleOverrides: {
			container: ({ ownerState }) => ({
				alignItems: "center",
				justifyContent: "center",
				animation: `${ownerState.open ? "rhythmGameOptionDialogFadeOpen" : "rhythmGameOptionDialogFadeClose"} ${
					(ownerState.open
						? tokens.popup.fadeOpenSeconds
						: tokens.popup.fadeCloseSeconds) * 1000
				}ms linear both`,
				"@keyframes rhythmGameOptionDialogFadeOpen": dialogFadeOpenKeyframes,
				"@keyframes rhythmGameOptionDialogFadeClose": dialogFadeCloseKeyframes,
			}),
			paper: ({ ownerState }) => ({
				width: `min(${tokens.popup.width}px, calc(100vw - 16px), calc((100vh - 16px) * ${tokens.popup.width} / ${tokens.popup.height}))`,
				height: "auto",
				aspectRatio: `${tokens.popup.width} / ${tokens.popup.height}`,
				maxWidth: "none",
				maxHeight: "none",
				margin: 0,
				padding: 0,
				rowGap: 0,
				borderRadius: tokens.popup.borderRadius,
				background: tokens.popup.background,
				boxShadow: tokens.popup.shadow,
				overflow: "hidden",
				animation: `${ownerState.open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
					(ownerState.open
						? tokens.popup.scaleOpenSeconds
						: tokens.popup.scaleCloseSeconds) * 1000
				}ms linear both`,
				"@keyframes rhythmGameOptionDialogOpen": dialogOpenKeyframes,
				"@keyframes rhythmGameOptionDialogClose": dialogCloseKeyframes,
				"&::before": {
					display: "none",
				},
			}),
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: {
				boxSizing: "border-box",
				display: "block",
				width: "100%",
				height: `${(tokens.popup.headerHeight / tokens.popup.height) * 100}%`,
				minHeight: 0,
				margin: 0,
				padding: 0,
				position: "relative",
			},
		},
	},
	MuiTabs: {
		styleOverrides: {
			root: {
				position: "absolute",
				left: `${(tokens.tab.left / tokens.popup.width) * 100}%`,
				top: `${(tokens.tab.top / tokens.popup.headerHeight) * 100}%`,
				width: `${((tokens.tab.width * 2 + 10) / tokens.popup.width) * 100}%`,
				height: `${(tokens.tab.height / tokens.popup.headerHeight) * 100}%`,
				minHeight: 0,
				"& .MuiTabs-scroller, & .MuiTabs-list": {
					height: "100%",
				},
				"& .MuiTabs-list": {
					gap: `${(10 / (tokens.tab.width * 2 + 10)) * 100}%`,
				},
			},
			indicator: {
				display: "none",
			},
		},
	},
	MuiTab: {
		styleOverrides: {
			root: {
				width: `${(tokens.tab.width / (tokens.tab.width * 2 + 10)) * 100}%`,
				minWidth: 0,
				maxWidth: "none",
				height: "100%",
				minHeight: 0,
				padding: 0,
				borderRadius: `${tokens.tab.borderRadius}px ${tokens.tab.borderRadius}px 0 0`,
				background: tokens.tab.inactiveBackground,
				color: tokens.tab.inactiveText,
				fontSize: tokens.tab.fontSize,
				lineHeight: 1,
				"&.Mui-selected": {
					background: tokens.tab.activeBackground,
					color: tokens.tab.activeText,
				},
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				boxSizing: "border-box",
				width: "100%",
				height: `${((tokens.popup.height - tokens.popup.headerHeight - tokens.popup.footerHeight) / tokens.popup.height) * 100}%`,
				maxHeight: "none",
				margin: 0,
				padding: 0,
				borderImageSource: "none",
				background: tokens.popup.bodyBackground,
				overflowX: "hidden",
				overflowY: "auto",
				scrollbarColor: `${tokens.popup.background} transparent`,
				scrollbarWidth: "thin",
			},
		},
	},
	MuiList: {
		styleOverrides: {
			root: {
				padding: 0,
				"&.RhythmGameOption-panel": {
					paddingTop: 42,
				},
			},
		},
	},
	MuiListSubheader: {
		styleOverrides: {
			root: {
				display: "flex",
				alignItems: "center",
				boxSizing: "border-box",
				height: tokens.section.height,
				padding: "0 60px",
				borderBottom: `2px solid ${tokens.section.lineColor}`,
				background: tokens.popup.bodyBackground,
				color: tokens.section.labelColor,
				fontSize: tokens.section.labelFontSize,
				lineHeight: 1,
			},
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: {
				display: "block",
				boxSizing: "border-box",
				height: tokens.section.rowHeight,
				padding: 0,
				position: "relative",
				color: tokens.section.labelColor,
				"&.RhythmGameOption-range": {
					height: 182,
					"&::after": {
						content: '""',
						position: "absolute",
						left: `${(50 / tokens.popup.width) * 100}%`,
						top: 66,
						width: `${(960 / tokens.popup.width) * 100}%`,
						height: 3,
						background: tokens.section.lineColor,
					},
				},
				"&.RhythmGameOption-toggle": {
					height: 84,
				},
				"&.RhythmGameOption-note": {
					height: 92,
					padding: "0 60px",
					whiteSpace: "pre-line",
					fontSize: 26,
				},
				"& .RhythmGameOption-rangeControls": {
					position: "absolute",
					left: `${(90 / tokens.popup.width) * 100}%`,
					top: 76,
					width: `${(900 / tokens.popup.width) * 100}%`,
					height: 100,
					"& > .MuiButton-root": {
						position: "absolute",
						top: 15,
						width: tokens.stepper.width,
						minWidth: tokens.stepper.width,
						height: tokens.stepper.height,
						padding: 3,
						border: 0,
						borderRadius: 35,
						background: "rgba(155, 145, 174, 0.6)",
						backgroundImage: "none",
						boxShadow: "inset 0 0 0 3px #ffffff",
						color: "#696365",
						fontSize: 30,
						"&::before": {
							display: "none",
						},
						"&:nth-of-type(1)": { left: `${(131 / 900) * 100}%` },
						"&:nth-of-type(2)": { left: `${(246 / 900) * 100}%` },
						"&:nth-of-type(3)": { left: `${(554 / 900) * 100}%` },
						"&:nth-of-type(4)": { left: `${(669 / 900) * 100}%` },
					},
					"& > .RhythmGameOption-value": {
						top: 10,
						left: `${(361 / 900) * 100}%`,
						right: "auto",
					},
				},
			},
		},
	},
	MuiListItemText: {
		styleOverrides: {
			root: {
				margin: 0,
				position: "absolute",
				zIndex: 1,
				left: `${(60 / tokens.popup.width) * 100}%`,
				top: 35,
				paddingRight: 16,
				background: tokens.popup.bodyBackground,
				".RhythmGameOption-range &": {
					top: 16,
				},
				".RhythmGameOption-toggle &": {
					top: 16,
				},
			},
			primary: {
				fontSize: tokens.section.labelFontSize,
				lineHeight: 1,
			},
		},
	},
	MuiSlider: {
		styleOverrides: {
			root: {
				boxSizing: "border-box",
				position: "absolute",
				left: `${(88 / tokens.popup.width) * 100}%`,
				top: 8,
				width: `${(tokens.slider.width / tokens.popup.width) * 100}%`,
				height: tokens.slider.height,
				padding: "43px 0",
				borderRadius: 50,
				color: "transparent",
				"@media (pointer: coarse)": {
					padding: "43px 0",
				},
			},
			rail: {
				height: tokens.slider.height,
				borderRadius: 50,
				background: "#ffffff",
				opacity: 1,
			},
			track: {
				height: tokens.slider.height,
				border: `${tokens.slider.fillInset}px solid #ffffff`,
				borderRadius: 50,
				background: `linear-gradient(90deg, ${tokens.slider.gradientStart}, ${tokens.slider.gradientEnd})`,
			},
			thumb: {
				width: tokens.slider.thumbSize,
				height: tokens.slider.thumbSize,
				border: "4px solid #696365",
				borderRadius: "50%",
				background: "#ffffff",
				boxShadow: `0 0 ${tokens.slider.thumbFalloff}px rgba(0, 0, 0, 0.3)`,
				"&::before": {
					inset: 4,
					borderRadius: "50%",
					background: "#ece1d8",
					boxShadow: "none",
				},
				"&:hover, &.Mui-focusVisible, &.Mui-active": {
					boxShadow: `0 0 ${tokens.slider.thumbFalloff}px rgba(0, 0, 0, 0.3)`,
				},
			},
		},
	},
	MuiSwitch: {
		styleOverrides: {
			root: {
				position: "absolute",
				top: 28,
				right: `${(91 / tokens.popup.width) * 100}%`,
				".RhythmGameOption-toggle &": {
					top: 8,
					right: `${(72 / tokens.popup.width) * 100}%`,
				},
			},
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: {
				"&.RhythmGameOption-value": {
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: tokens.slider.valueWidth,
					height: tokens.slider.valueHeight,
					position: "absolute",
					top: 18,
					right: `${(26 / tokens.popup.width) * 100}%`,
					borderRadius: 40,
					background: tokens.popup.background,
					color: "#ffffff",
					fontFamily: '"Poppins", sans-serif',
					fontSize: tokens.slider.valueFontSize,
					lineHeight: 1,
				},
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: {
				display: "flex",
				justifyContent: "center",
				gap: 42,
				boxSizing: "border-box",
				left: "auto",
				width: "100%",
				height: `${(tokens.popup.footerHeight / tokens.popup.height) * 100}%`,
				transform: "none",
				alignItems: "center",
				padding: 0,
				background: tokens.popup.bodyBackground,
			},
		},
	},
	MuiButton: {
		defaultProps: {
			disableElevation: true,
			disableRipple: true,
			variant: "contained",
		},
		styleOverrides: {
			root: {
				width: tokens.button.width,
				minWidth: tokens.button.width,
				height: tokens.button.height,
				padding: 5,
				border: 0,
				borderRadius: 0,
				backgroundColor: "transparent",
				backgroundImage: rhythmGameOptionOkButtonImage,
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
				backgroundSize: "100% 100%",
				boxShadow: "none",
				color: "#ffffff",
				fontSize: tokens.button.fontSize,
				lineHeight: 1,
				transform: "scale(1)",
				transition: `transform ${tokens.button.transitionDuration}s linear`,
				"&::before": {
					display: "none",
				},
				"&:active": {
					transform: `scale(${tokens.button.pressedScale})`,
				},
				"&:hover": {
					backgroundColor: "transparent",
					backgroundImage: rhythmGameOptionOkButtonImage,
				},
				"&.Mui-disabled": {
					backgroundColor: "transparent",
					backgroundImage: rhythmGameOptionOkButtonImage,
					color: "#ffffff",
					opacity: 1,
				},
				"&&.MuiButton-colorPrimary": {
					backgroundColor: "transparent",
					backgroundImage: rhythmGameOptionOkButtonImage,
				},
				"&&.MuiButton-colorInherit": {
					backgroundColor: "transparent",
					backgroundImage: rhythmGameOptionCancelButtonImage,
					"&:hover": {
						backgroundColor: "transparent",
						backgroundImage: rhythmGameOptionCancelButtonImage,
					},
					"&.Mui-disabled": {
						backgroundColor: "transparent",
						backgroundImage: rhythmGameOptionCancelButtonImage,
						color: "#ffffff",
						opacity: 1,
					},
				},
			},
		},
	},
} satisfies Components<Theme>;
