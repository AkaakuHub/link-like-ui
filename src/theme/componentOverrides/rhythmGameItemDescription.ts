import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameItemDescriptionTokens } from "../rhythmGameItemDescriptionTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";

const tokens = rhythmGameItemDescriptionTokens;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperWidthFalse:not(.MuiDialog-paperFullWidth)";
const withinItemDescriptionDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinItemDescriptionContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root &`]: style,
});

export const rhythmGameItemDescriptionOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinItemDescriptionDialog({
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
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.title.fontSize,
				fontWeight: 700,
				lineHeight: 1,
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinItemDescriptionDialog({
				position: "absolute",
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
	MuiDialogContent: {
		styleOverrides: {
			root: withinItemDescriptionDialog({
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
	MuiBadge: {
		styleOverrides: {
			root: withinItemDescriptionContent({
				position: "absolute",
				left: tokens.item.iconLeft,
				top: tokens.item.iconTop,
				width: tokens.item.iconSize,
				height: tokens.item.iconSize,
			}),
			badge: withinItemDescriptionContent({
				right: tokens.item.countRight,
				bottom: tokens.item.countBottomCenter - tokens.item.countHeight / 2,
				top: "auto",
				width:
					tokens.item.countTextPreferredWidth +
					tokens.item.countHorizontalPadding * 2,
				height: tokens.item.countHeight,
				minWidth: 0,
				paddingInline: tokens.item.countHorizontalPadding,
				borderRadius: 16,
				background: tokens.colors.countBackground,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.item.countFontSize,
				fontWeight: 700,
				lineHeight: 1,
				transform: "none",
				transformOrigin: "right bottom",
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinItemDescriptionContent({
				width: tokens.item.iconSize,
				height: tokens.item.iconSize,
				borderRadius: 0,
				background: "transparent",
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinItemDescriptionContent({
				position: "absolute",
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontWeight: 700,
				lineHeight: 1,
				"&.MuiTypography-h6": {
					left: tokens.item.nameLeft,
					top: tokens.item.nameTop,
					width: tokens.item.nameWidth,
					height: tokens.item.nameHeight,
					fontSize: tokens.item.nameFontSize,
					textAlign: "center",
				},
				"&.MuiTypography-body1": {
					left: tokens.item.descriptionLeft,
					top: tokens.item.descriptionTop,
					width: tokens.item.descriptionWidth,
					height: tokens.item.descriptionHeight,
					fontSize: tokens.item.descriptionFontSize,
					lineHeight: 1.4,
					textAlign: "left",
					whiteSpace: "pre-line",
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinItemDescriptionDialog({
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
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.actions.fontSize,
					fontWeight: 700,
				},
			}),
		},
	},
};
