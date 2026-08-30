import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameGrandPrixResetTokens } from "../rhythmGameGrandPrixResetTokens";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";

const tokens = rhythmGameGrandPrixResetTokens;
const paperSelector =
	".MuiDialog-scrollPaper .MuiDialog-paperFullWidth.MuiDialog-paperWidthLg";
const withinResetDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinResetContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root &`]: style,
});

export const rhythmGameGrandPrixResetOverrides: Components<Theme> = {
	MuiIconButton: {
		styleOverrides: {
			root: withinResetDialog({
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
			root: withinResetDialog({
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
				textAlign: "center",
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinResetDialog({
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
	MuiTypography: {
		styleOverrides: {
			root: withinResetContent({
				position: "absolute",
				left: tokens.description.left,
				top: tokens.description.top,
				width: tokens.description.width,
				height: tokens.description.height,
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.description.fontSize,
				fontWeight: 700,
				lineHeight: 1.4,
				whiteSpace: "pre-line",
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinResetDialog({
				position: "absolute",
				left: 0,
				top: tokens.actions.top,
				width: "100%",
				height: tokens.actions.height,
				padding: 0,
				transform: "none",
				"& > .MuiButton-root": {
					position: "absolute",
					top: tokens.actions.buttonTop,
					width: tokens.actions.buttonWidth,
					minWidth: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					padding: 0,
					border: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.actions.fontSize,
					fontWeight: 700,
					"&::before": { display: "none" },
					"&:active": { transform: "scale(0.9)" },
				},
				"& > .MuiButton-root:first-of-type": {
					left: tokens.actions.buttonLeft[0],
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
				},
				"& > .MuiButton-root:last-of-type": {
					left: tokens.actions.buttonLeft[1],
					background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
};
