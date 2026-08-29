import type { Components, Theme } from "@mui/material/styles";
import { linkLikeTokens } from "../tokens";

export const dialogOverrides = {
	MuiBackdrop: {
		styleOverrides: {
			root: {
				backgroundColor: `rgb(0 0 0 / ${linkLikeTokens.popup.backdropOpacity})`,
			},
		},
	},
	MuiDialog: {
		styleOverrides: {
			paper: {
				width: linkLikeTokens.popup.width,
				maxWidth: `calc(100% - ${linkLikeTokens.popup.viewportGap})`,
				margin: 0,
				borderRadius: `${linkLikeTokens.popup.headerRadius} ${linkLikeTokens.popup.headerRadius} 0 0`,
				background: linkLikeTokens.color.content,
				boxShadow: "none",
				overflow: "visible",
			},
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
				background: linkLikeTokens.gradient.header,
				color: linkLikeTokens.color.white,
				fontSize: linkLikeTokens.popup.titleFontSize,
				fontWeight: 500,
				lineHeight: "normal",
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
				background: linkLikeTokens.color.content,
				fontSize: linkLikeTokens.popup.bodyFontSize,
				color: linkLikeTokens.color.text,
				scrollbarColor: `${linkLikeTokens.color.scrollbar} transparent`,
				scrollbarWidth: "thin",
				"&::-webkit-scrollbar": {
					width: linkLikeTokens.popup.scrollbarWidth,
				},
				"&::-webkit-scrollbar-thumb": {
					backgroundColor: linkLikeTokens.color.scrollbar,
					borderRadius: linkLikeTokens.popup.scrollbarRadius,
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
				background: linkLikeTokens.color.white,
			},
		},
	},
} satisfies Components<Theme>;
