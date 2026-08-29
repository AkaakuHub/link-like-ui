import type { Components, Theme } from "@mui/material/styles";
import {
	createDialogOpacityKeyframes,
	createDialogScaleKeyframes,
} from "../dialogAnimation";
import { linkLikeTokens } from "../tokens";

const dialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	linkLikeTokens.popup.scaleOpenSeconds,
	linkLikeTokens.popup.initialScale,
);
const dialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	linkLikeTokens.popup.scaleCloseSeconds,
	linkLikeTokens.popup.initialScale,
);
const dialogFadeOpenKeyframes = createDialogOpacityKeyframes(
	"open",
	linkLikeTokens.popup.fadeOpenSeconds,
);
const dialogFadeCloseKeyframes = createDialogOpacityKeyframes(
	"close",
	linkLikeTokens.popup.fadeCloseSeconds,
);
const backdropFadeOpenKeyframes = createDialogOpacityKeyframes(
	"open",
	linkLikeTokens.popup.fadeOpenSeconds,
	"out",
);
const backdropFadeCloseKeyframes = createDialogOpacityKeyframes(
	"close",
	linkLikeTokens.popup.fadeCloseSeconds,
	"out",
);

export const dialogOverrides = {
	MuiBackdrop: {
		styleOverrides: {
			root: ({ ownerState }) => ({
				backgroundColor: `rgb(0 0 0 / ${linkLikeTokens.popup.backdropOpacity})`,
				animation: `${ownerState.open ? "linkLikeBackdropFadeOpen" : "linkLikeBackdropFadeClose"} ${
					(ownerState.open
						? linkLikeTokens.popup.fadeOpenSeconds
						: linkLikeTokens.popup.fadeCloseSeconds) * 1000
				}ms linear both`,
				"@keyframes linkLikeBackdropFadeOpen": backdropFadeOpenKeyframes,
				"@keyframes linkLikeBackdropFadeClose": backdropFadeCloseKeyframes,
			}),
		},
	},
	MuiDialog: {
		defaultProps: {
			transitionDuration: {
				enter: linkLikeTokens.popup.fadeOpenSeconds * 1000,
				exit: linkLikeTokens.popup.fadeCloseSeconds * 1000,
			},
		},
		styleOverrides: {
			container: ({ ownerState }) => ({
				animation: `${ownerState.open ? "linkLikeDialogFadeOpen" : "linkLikeDialogFadeClose"} ${
					(ownerState.open
						? linkLikeTokens.popup.fadeOpenSeconds
						: linkLikeTokens.popup.fadeCloseSeconds) * 1000
				}ms linear both`,
				"@keyframes linkLikeDialogFadeOpen": dialogFadeOpenKeyframes,
				"@keyframes linkLikeDialogFadeClose": dialogFadeCloseKeyframes,
			}),
			paper: ({ ownerState }) => ({
				isolation: "isolate",
				position: "relative",
				width: linkLikeTokens.popup.width,
				maxWidth: `calc(100% - ${linkLikeTokens.popup.viewportGap})`,
				margin: 0,
				borderRadius: 0,
				background: "transparent",
				boxShadow: "none",
				overflow: "visible",
				"&::before": {
					content: '""',
					position: "absolute",
					zIndex: -1,
					inset: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: `${linkLikeTokens.popup.backgroundBorderTop} 0 ${linkLikeTokens.popup.backgroundBorderBottom}`,
					borderImageSource: linkLikeTokens.popup.backgroundImage,
					borderImageSlice: linkLikeTokens.popup.backgroundSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					pointerEvents: "none",
				},
				animation: `${ownerState.open ? "linkLikeDialogOpen" : "linkLikeDialogClose"} ${
					(ownerState.open
						? linkLikeTokens.popup.scaleOpenSeconds
						: linkLikeTokens.popup.scaleCloseSeconds) * 1000
				}ms linear both`,
				"@keyframes linkLikeDialogOpen": dialogOpenKeyframes,
				"@keyframes linkLikeDialogClose": dialogCloseKeyframes,
			}),
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: {
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: linkLikeTokens.popup.titleWidth,
				height: linkLikeTokens.popup.titleHeight,
				marginInline: "auto",
				padding: 0,
				background: "transparent",
				color: linkLikeTokens.color.white,
				fontSize: linkLikeTokens.popup.titleFontSize,
				fontWeight: 500,
				lineHeight: linkLikeTokens.typography.notoSansLineHeight,
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				width: linkLikeTokens.popup.contentWidth,
				maxHeight: linkLikeTokens.popup.contentMaxHeight,
				marginInline: "auto",
				padding: 0,
				borderStyle: "solid",
				borderWidth: 0,
				borderImageSource: linkLikeTokens.popup.contentImage,
				borderImageSlice: linkLikeTokens.popup.contentSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: linkLikeTokens.popup.contentBorder,
				background: "transparent",
				fontSize: linkLikeTokens.popup.bodyFontSize,
				color: linkLikeTokens.color.text,
				"&::-webkit-scrollbar": {
					width: linkLikeTokens.popup.scrollbarWidth,
				},
				"&::-webkit-scrollbar-thumb": {
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: `${linkLikeTokens.popup.scrollbarBorder} 0`,
					borderImageSource: linkLikeTokens.popup.scrollbarImage,
					borderImageSlice: linkLikeTokens.popup.scrollbarSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
				},
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: {
				position: "relative",
				left: "50%",
				width: linkLikeTokens.popup.footerWidth,
				height: linkLikeTokens.popup.footerHeight,
				transform: "translateX(-50%)",
				justifyContent: "center",
				gap: 0,
				padding: 0,
				background: "transparent",
			},
		},
	},
} satisfies Components<Theme>;
