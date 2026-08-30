import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { getGrandPrixSafetyPaddingTop } from "../rhythmGameGrandPrixSafety";
import { rhythmGameGrandPrixSafetyTokens } from "../rhythmGameGrandPrixSafetyTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";

const tokens = rhythmGameGrandPrixSafetyTokens;
const paperSelector =
	".MuiDialog-scrollPaper .MuiDialog-paperWidthFalse:not(.MuiDialog-paperFullWidth)";
const withinSafetyDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinSafetyContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root &`]: style,
});

export const rhythmGameGrandPrixSafetyOverrides: Components<Theme> = {
	MuiIconButton: {
		styleOverrides: {
			root: withinSafetyDialog({
				position: "absolute",
				zIndex: 1,
				top: tokens.header.closeTop,
				right: tokens.header.closeRight,
				width: tokens.header.closeSize,
				height: tokens.header.closeSize,
				padding: 0,
				borderRadius: 0,
				background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
				"&:hover": {
					background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: withinSafetyDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: tokens.title.left,
				top: tokens.body.top + tokens.title.top,
				width: tokens.title.width,
				height: tokens.title.height,
				margin: 0,
				padding: 0,
				borderBottom: `${tokens.title.lineHeight}px solid ${tokens.colors.line}`,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.title.fontSize,
				fontWeight: 800,
				lineHeight: 1,
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinSafetyDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.body.top,
				width: "100%",
				height: tokens.body.height,
				margin: 0,
				padding: 0,
				border: 0,
				background: "transparent",
				overflow: "hidden",
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinSafetyContent({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.list.top,
				width: "100%",
				height: tokens.list.height,
				margin: 0,
				padding: `${getGrandPrixSafetyPaddingTop(3)}px 0 ${tokens.list.paddingBottom}px`,
				overflow: "hidden auto",
				scrollbarColor: `${tokens.colors.line} transparent`,
				scrollbarWidth: "thin",
				"&:has(> .MuiListItem-root:only-child)": {
					paddingTop: getGrandPrixSafetyPaddingTop(1),
				},
				"&:has(> .MuiListItem-root:nth-of-type(2):last-of-type)": {
					paddingTop: getGrandPrixSafetyPaddingTop(2),
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinSafetyContent({
				boxSizing: "border-box",
				width: tokens.list.itemWidth,
				height: tokens.list.itemHeight,
				margin: `0 0 ${tokens.list.itemSpacing}px`,
				padding: 0,
				"&:last-child": { marginBottom: 0 },
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinSafetyContent({
				width: "100%",
				height: "100%",
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.list.fontSize,
				fontWeight: 700,
				lineHeight: 1.2,
				textAlign: "center",
				whiteSpace: "pre-line",
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinSafetyDialog({
				position: "absolute",
				left: 0,
				top: tokens.actions.top,
				width: "100%",
				height: tokens.actions.height,
				padding: 0,
				transform: "none",
				"& > .MuiButton-root": {
					position: "absolute",
					left: tokens.actions.buttonLeft,
					top: tokens.actions.buttonTop,
					width: tokens.actions.buttonWidth,
					minWidth: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					padding: 0,
					border: 0,
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.actions.fontSize,
					fontWeight: 700,
					"&::before": { display: "none" },
					"&:active": { transform: "scale(0.9)" },
				},
			}),
		},
	},
};
