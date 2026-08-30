import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { rhythmGameStaminaListTokens } from "../rhythmGameStaminaListTokens";

const tokens = rhythmGameStaminaListTokens;
const paperSelector =
	".MuiDialog-paperFullWidth.MuiDialog-paperWidthMd:not(.MuiDialog-paperFullScreen)";
const withinStaminaListDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinStaminaListCellContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiListItemButton-root > .MuiCard-root > .MuiCardContent-root > &`]:
		style,
});

export const rhythmGameStaminaListOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinStaminaListDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: tokens.title.left,
				top: tokens.body.top + tokens.title.top,
				width: tokens.title.width,
				height: tokens.title.height,
				margin: 0,
				padding: 0,
				borderBottom: `${tokens.title.lineHeight}px solid ${tokens.colors.accent}`,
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
			root: withinStaminaListDialog({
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
			root: withinStaminaListDialog({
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
				"&::before": { display: "none" },
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinStaminaListDialog({
				boxSizing: "border-box",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				position: "absolute",
				left: tokens.scroll.left,
				top: tokens.scroll.top,
				width: tokens.scroll.width,
				height: tokens.scroll.height,
				margin: 0,
				padding: 0,
				gap: tokens.scroll.cellGap,
				overflowX: "hidden",
				overflowY: "auto",
			}),
		},
	},
	MuiListItemButton: {
		styleOverrides: {
			root: withinStaminaListDialog({
				boxSizing: "border-box",
				position: "relative",
				flex: "0 0 auto",
				width: tokens.cell.width,
				height: tokens.cell.height,
				minHeight: tokens.cell.height,
				padding: 0,
				borderRadius: tokens.cell.borderRadius,
				background: "transparent",
				"&.Mui-disabled": {
					opacity: 1,
				},
				"&.Mui-disabled::after": {
					content: '""',
					position: "absolute",
					inset: 0,
					zIndex: 2,
					borderRadius: tokens.cell.borderRadius,
					background: `rgba(0, 0, 0, ${tokens.cell.disabledOpacity})`,
				},
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinStaminaListDialog({
				boxSizing: "border-box",
				width: tokens.cell.width,
				height: tokens.cell.height,
				padding: tokens.cell.inset,
				borderRadius: tokens.cell.borderRadius,
				background: tokens.colors.accent,
				boxShadow: "none",
			}),
		},
	},
	MuiCardContent: {
		styleOverrides: {
			root: withinStaminaListDialog({
				boxSizing: "border-box",
				position: "relative",
				width: "100%",
				height: "100%",
				padding: 0,
				borderRadius: tokens.cell.contentRadius,
				background: tokens.colors.background,
				"&:last-child": { paddingBottom: 0 },
			}),
		},
	},
	MuiBadge: {
		styleOverrides: {
			root: withinStaminaListDialog({
				position: "absolute",
				left: tokens.cell.avatarLeft - tokens.cell.inset,
				top: tokens.cell.avatarTop - tokens.cell.inset,
			}),
			badge: withinStaminaListDialog({
				minWidth: tokens.cell.badgeWidth,
				height: tokens.cell.badgeHeight,
				padding: "0 8px",
				borderRadius: 16,
				background: tokens.colors.text,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.cell.labelFontSize,
				fontWeight: 700,
				transform: "translate(0, 50%)",
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinStaminaListDialog({
				width: tokens.cell.avatarSize,
				height: tokens.cell.avatarSize,
				borderRadius: 0,
				background: tokens.popup.background,
			}),
		},
	},
	MuiListItemText: {
		styleOverrides: {
			root: withinStaminaListDialog({
				position: "absolute",
				left: tokens.cell.nameLeft - tokens.cell.inset,
				top: tokens.cell.nameTop - tokens.cell.inset,
				width: tokens.cell.lineWidth,
				height:
					tokens.cell.lineTop - tokens.cell.nameTop + tokens.cell.lineHeight,
				margin: 0,
				padding: 0,
				borderBottom: `${tokens.cell.lineHeight}px solid ${tokens.colors.line}`,
			}),
			primary: withinStaminaListDialog({
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.cell.nameFontSize,
				fontWeight: 700,
				lineHeight: 1,
				textAlign: "left",
				display: "block",
				height: tokens.cell.nameFontSize,
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinStaminaListCellContent({
				position: "absolute",
				left: tokens.cell.labelLeft - tokens.cell.inset,
				width: tokens.cell.labelWidth,
				height: tokens.cell.labelHeight,
				borderRadius: 100,
				background: tokens.colors.accent,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.cell.labelFontSize,
				fontWeight: 700,
				"&.MuiChip-colorPrimary": {
					top: tokens.cell.labelTop[0] - tokens.cell.inset,
				},
				"&.MuiChip-colorSecondary": {
					top: tokens.cell.labelTop[1] - tokens.cell.inset,
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinStaminaListCellContent({
				position: "absolute",
				left: tokens.cell.valueLeft - tokens.cell.inset,
				width: tokens.cell.valueWidth,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.cell.valueFontSize,
				fontWeight: 700,
				lineHeight: 1,
				"&.MuiTypography-body1": {
					top: tokens.cell.valueTop[0] - tokens.cell.inset,
				},
				"&.MuiTypography-body2": {
					top: tokens.cell.valueTop[1] - tokens.cell.inset,
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinStaminaListDialog({
				position: "absolute",
				left: 0,
				top: tokens.actions.top,
				width: "100%",
				height: tokens.actions.height,
				padding: 0,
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
