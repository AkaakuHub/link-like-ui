import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameGrowSkipConfirmTokens } from "../rhythmGameGrowSkipConfirmTokens";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";

const tokens = rhythmGameGrowSkipConfirmTokens;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperFullScreen.MuiDialog-paperWidthLg";
const withinPopup = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinBody = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root > &`]: style,
});
const closeIconUrl = new URL(
	"../../assets/rhythmGameGrandPrixCardUsage/ui_sc2_popup_close.png",
	import.meta.url,
).href;

export const rhythmGameGrowSkipConfirmOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.title.top,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: tokens.popup.width,
				height: tokens.title.height,
				margin: 0,
				padding: 0,
				color: "#ffffff",
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.title.fontSize,
				fontWeight: 800,
				lineHeight: 1,
				textAlign: "center",
				textIndent: 0,
				transform: "none",
				"&::after": {
					content: '""',
					position: "absolute",
					left: tokens.title.lineLeft,
					top: tokens.title.lineTop,
					display: "block",
					width: tokens.title.lineWidth,
					height: tokens.title.lineHeight,
					background: tokens.title.lineColor,
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.body.top,
				display: "block",
				width: tokens.popup.width,
				height: tokens.body.height,
				maxHeight: "none",
				margin: 0,
				padding: 0,
				border: 0,
				background: "transparent",
				overflow: "hidden",
				"&::before, &::after": { display: "none" },
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinBody({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: tokens.popup.width,
				margin: 0,
				padding: 0,
				color: "#ffffff",
				fontWeight: 700,
				lineHeight: 1,
				textAlign: "center",
				whiteSpace: "pre-line",
				"&.MuiTypography-h6": {
					top: tokens.body.questionTop - tokens.body.top,
					height: tokens.body.questionHeight,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.body.questionFontSize,
					fontWeight: 800,
				},
				"&.MuiTypography-body1": {
					top: tokens.body.descriptionTop - tokens.body.top,
					height: tokens.body.descriptionHeight,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.body.descriptionFontSize,
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.footer.top,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				flexDirection: "row",
				flexWrap: "nowrap",
				gap: tokens.footer.buttonGap,
				width: tokens.popup.width,
				height: tokens.footer.height,
				margin: 0,
				padding: 0,
				transform: "none",
				"& > .MuiButton-root": {
					position: "relative",
					left: "auto !important",
					top: "0 !important",
					width: tokens.footer.buttonWidth,
					minWidth: tokens.footer.buttonWidth,
					height: tokens.footer.buttonHeight,
					margin: 0,
					padding: 0,
					border: 0,
					borderRadius: 0,
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.footer.buttonFontSize,
					fontWeight: 700,
					lineHeight: 1,
					textTransform: "none",
					"&::before, &::after": { display: "none" },
					"&.MuiButton-colorSecondary": {
						background: `transparent ${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					},
					"&.MuiButton-colorPrimary": {
						background: `transparent ${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
					},
					"&:hover": { backgroundColor: "transparent" },
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinPopup({
				position: "absolute",
				zIndex: 1,
				left: tokens.close.left,
				top: tokens.close.top,
				width: tokens.close.size,
				height: tokens.close.size,
				padding: 0,
				borderRadius: 0,
				background: `url("${closeIconUrl}") center / 100% 100% no-repeat`,
				"&::before, &::after": { display: "none" },
			}),
		},
	},
};
