import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameGrowEvolutionResultTokens } from "../rhythmGameGrowEvolutionResultTokens";
import { rhythmGameGrowSkillLevelArrowImage } from "../rhythmGameGrowSkillLevelImages";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";

const tokens = rhythmGameGrowEvolutionResultTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root > [aria-label="特訓結果card"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} > .MuiDialogContent-root &`]: style,
});
const withinContentDirectChildren = (
	parents: readonly string[],
	style: CSSObject,
): CSSObject => ({
	[parents
		.map((parent) => `${paperSelector} > .MuiDialogContent-root ${parent} > &`)
		.join(", ")]: style,
});
const withinActions = (style: CSSObject): CSSObject => ({
	[`${paperSelector} > .MuiDialogActions-root &`]: style,
});

export const rhythmGameGrowEvolutionResultOverrides: Components<Theme> = {
	MuiIconButton: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				zIndex: 2,
				top: tokens.header.closeTop,
				right: tokens.header.closeRight,
				left: "auto",
				width: tokens.header.closeSize,
				height: tokens.header.closeSize,
				padding: 0,
				borderRadius: 0,
				background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				position: "relative",
				inset: "auto",
				left: 0,
				top: 0,
				flex: "0 0 auto",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: tokens.parameter.topGap,
				width: "100%",
				height: "auto",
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
	MuiCardMedia: {
		styleOverrides: {
			root: withinContent({
				flex: `0 0 ${tokens.card.height}px`,
				width: "100%",
				height: tokens.card.height,
				borderRadius: `${tokens.popup.borderRadius}px ${tokens.popup.borderRadius}px 0 0`,
				background: "#ffffff",
				objectFit: "fill",
				overflow: "hidden",
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="特訓結果パラメータ"]': {
					display: "flex",
					flexDirection: "column",
					gap: tokens.parameter.gap,
					width: "100%",
				},
				'&[aria-label="スタイルLv上限"], &[aria-label="スキルAP"]': {
					position: "relative",
					flex: `0 0 ${tokens.parameter.rowHeight}px`,
					width: tokens.parameter.rowWidth,
					height: tokens.parameter.rowHeight,
					marginLeft: 50,
				},
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinContentDirectChildren(
				['[aria-label="スタイルLv上限"]', '[aria-label="スキルAP"]'],
				{
					position: "absolute",
					left: 0,
					top: 0,
					width: tokens.parameter.labelWidth,
					height: tokens.parameter.rowHeight,
					borderRadius: tokens.parameter.rowHeight / 2,
					background: tokens.colors.accent,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.parameter.labelFontSize,
					fontWeight: 800,
				},
			),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinContentDirectChildren(
				['[aria-label="スタイルLv上限"]', '[aria-label="スキルAP"]'],
				{
					position: "absolute",
					top: tokens.parameter.valueTop,
					height: tokens.parameter.valueHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.parameter.valueFontSize,
					fontWeight: 800,
					lineHeight: 1,
					"&:nth-of-type(1)": {
						left: tokens.parameter.previousLeft,
						width: tokens.parameter.previousWidth,
					},
					"&:nth-of-type(2)": {
						left: tokens.parameter.afterLeft,
						width: tokens.parameter.afterWidth,
					},
				},
			),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="特訓結果変更後へ"]': {
					position: "absolute",
					left: tokens.parameter.arrowLeft,
					top: tokens.parameter.arrowTop,
					width: tokens.parameter.arrowWidth,
					height: tokens.parameter.arrowHeight,
					borderRadius: 0,
					background: `${rhythmGameGrowSkillLevelArrowImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				position: "relative",
				inset: "auto",
				left: 0,
				top: 0,
				flex: `0 0 ${tokens.footer.height}px`,
				display: "flex",
				alignItems: "flex-start",
				justifyContent: "center",
				width: "100%",
				height: tokens.footer.height,
				padding: `${tokens.footer.buttonTop}px 0 0`,
				transform: "none",
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinActions({
				position: "relative",
				width: tokens.footer.buttonWidth,
				minWidth: tokens.footer.buttonWidth,
				height: tokens.footer.buttonHeight,
				padding: 0,
				border: 0,
				borderRadius: 0,
				background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.footer.fontSize,
				fontWeight: 700,
				"&::before, &::after": { display: "none" },
			}),
		},
	},
};
