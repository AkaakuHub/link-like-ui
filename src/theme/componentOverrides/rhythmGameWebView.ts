import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameWebViewTokens } from "../rhythmGameWebViewTokens";
import { linkLikeTokens } from "../tokens";

const tokens = rhythmGameWebViewTokens;
const paperSelector = ".MuiDialog-paperFullScreen.MuiDialog-paperWidthMd";
const withinWebViewPopup = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const rhythmGameWebViewOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinWebViewPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: `${tokens.header.left}px !important`,
				top: `${tokens.header.titleTop}px !important`,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: `${tokens.header.titleWidth}px !important`,
				height: `${tokens.header.titleHeight}px !important`,
				margin: 0,
				padding: 0,
				color: linkLikeTokens.color.manualText,
				fontFamily: '"Noto Sans JP", sans-serif',
				fontSize: tokens.header.fontSize,
				fontWeight: 500,
				lineHeight: 1.448,
				textAlign: "center",
				transform: "none !important",
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinWebViewPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: `${tokens.viewport.left}px !important`,
				top: `${tokens.viewport.top}px !important`,
				width: `${tokens.viewport.width}px !important`,
				height: `${tokens.viewport.height}px !important`,
				maxHeight: "none",
				margin: 0,
				padding: 0,
				border: 0,
				borderImage: "none",
				background: "#ffffff",
				overflow: "hidden !important",
				"&::before, &::after": { display: "none" },
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinWebViewPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: `${tokens.footer.left}px !important`,
				top: `${tokens.footer.top}px !important`,
				display: "block",
				width: `${tokens.footer.width}px !important`,
				height: `${tokens.footer.height}px !important`,
				margin: 0,
				padding: "0 !important",
				transform: "none !important",
				"& > .MuiButton-root": {
					boxSizing: "border-box",
					position: "absolute",
					left: tokens.button.left,
					top: tokens.button.top,
					width: tokens.button.width,
					minWidth: tokens.button.width,
					height: tokens.button.height,
					margin: 0,
					padding: 0,
					borderStyle: "solid",
					borderWidth: linkLikeTokens.popup.buttonNegativeBorderWidth,
					borderImageSource: linkLikeTokens.popup.buttonNegativeImage,
					borderImageSlice: linkLikeTokens.popup.buttonNegativeSlice,
					borderImageRepeat: "stretch",
					background: "transparent",
					color: linkLikeTokens.color.manualText,
					fontFamily: linkLikeTokens.commonButton.fontFamily,
					fontSize: tokens.button.fontSize,
					fontWeight: 400,
					lineHeight: linkLikeTokens.commonButton.lineHeight,
					textTransform: "none",
					"&::before, &::after": { display: "none" },
					"&:hover": { background: "transparent" },
				},
			}),
		},
	},
};
