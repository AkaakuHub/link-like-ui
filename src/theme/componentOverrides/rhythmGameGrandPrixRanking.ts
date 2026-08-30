import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameGrandPrixRankingTokens } from "../rhythmGameGrandPrixRankingTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";

const tokens = rhythmGameGrandPrixRankingTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogTitle-root[aria-label="ライブグランプリ成績title"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const rhythmGameGrandPrixRankingOverrides: Components<Theme> = {
	MuiDialog: {
		styleOverrides: {
			paper: {
				[`&${paperSelector}`]: {
					position: "relative",
					width: tokens.width,
					maxWidth: "none",
					height:
						tokens.headerHeight +
						tokens.nameHeight +
						tokens.personalHeight +
						tokens.actionsHeight,
					maxHeight: "none",
					margin: 0,
					borderRadius: 32,
					background: tokens.colors.paper,
					boxShadow: "0 0 12px 3px rgba(0, 0, 0, 0.3019607961177826)",
					overflow: "hidden",
					'&:has(> .MuiDialogContent-root > [data-ranking-section="circle"])': {
						height:
							tokens.headerHeight +
							tokens.nameHeight +
							tokens.circleHeight +
							tokens.personalHeight +
							tokens.actionsHeight,
					},
				},
			},
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.header.titleTop,
				width: "100%",
				height: tokens.header.titleHeight,
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.header.fontSize,
				fontWeight: 800,
				lineHeight: `${tokens.header.titleHeight}px`,
				textAlign: "center",
				"&::after": {
					position: "absolute",
					content: '""',
					left: tokens.header.lineLeft,
					top: tokens.header.lineTop - tokens.header.titleTop,
					width: tokens.header.lineWidth,
					height: tokens.header.lineHeight,
					background: tokens.colors.line,
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="ライブグランプリ成績を閉じる"]': {
					position: "absolute",
					zIndex: 2,
					top: tokens.header.closeTop,
					right: tokens.header.closeRight,
					width: tokens.header.closeSize,
					height: tokens.header.closeSize,
					padding: 0,
					borderRadius: 0,
					background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				left: 0,
				top: tokens.headerHeight,
				width: "100%",
				height: tokens.nameHeight + tokens.personalHeight,
				padding: 0,
				overflow: "hidden",
				'&:has(> [data-ranking-section="circle"])': {
					height:
						tokens.nameHeight + tokens.circleHeight + tokens.personalHeight,
				},
				'& > [data-ranking-section="name"]': {
					position: "absolute",
					left: (tokens.width - tokens.name.width) / 2,
					top: tokens.name.top,
					width: tokens.name.width,
					height: tokens.name.height,
					borderRadius: tokens.name.height / 2,
					background: tokens.colors.text,
				},
				'& > [data-ranking-section="circle"], & > [data-ranking-section="personal"]':
					{
						position: "absolute",
						left: 0,
						width: "100%",
					},
				'& > [data-ranking-section="circle"]': {
					top: tokens.nameHeight,
					height: tokens.circleHeight,
				},
				'& > [data-ranking-section="personal"]': {
					top: tokens.nameHeight,
					height: tokens.personalHeight,
				},
				'&:has(> [data-ranking-section="circle"]) > [data-ranking-section="personal"]':
					{
						top: tokens.nameHeight + tokens.circleHeight,
					},
				'& [data-ranking-heading="true"]': {
					position: "absolute",
					left: (tokens.width - tokens.section.headingWidth) / 2,
					top: tokens.section.headingTop,
					width: tokens.section.headingWidth,
					height: tokens.section.headingHeight,
					borderRadius: tokens.section.headingHeight / 2,
					background: tokens.colors.line,
				},
				'& [data-ranking-row="true"]': {
					position: "absolute",
					left: (tokens.width - tokens.section.rowWidth) / 2,
					width: tokens.section.rowWidth,
					height: tokens.section.rowHeight,
				},
				'& [data-ranking-row-index="0"]': { top: tokens.section.rowsTop },
				'& [data-ranking-row-index="1"]': {
					top: tokens.section.rowsTop + tokens.section.rowStep,
				},
				'& [data-ranking-row-index="2"]': {
					top: tokens.section.rowsTop + tokens.section.rowStep * 2,
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinDialog({
				margin: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontWeight: 800,
				'&[data-ranking-name="true"]': {
					width: "100%",
					height: "100%",
					fontSize: tokens.name.fontSize,
					lineHeight: `${tokens.name.height}px`,
					textAlign: "center",
				},
				'&[data-ranking-heading-label="true"]': {
					width: "100%",
					height: "100%",
					fontSize: tokens.section.headingFontSize,
					lineHeight: `${tokens.section.headingHeight}px`,
					textAlign: "center",
				},
				'&[data-ranking-label="true"], &[data-ranking-value="true"]': {
					position: "absolute",
					top: 0,
					height: tokens.section.rowHeight,
					fontSize: tokens.section.fontSize,
					lineHeight: `${tokens.section.rowHeight}px`,
				},
				'&[data-ranking-label="true"]': {
					left: 0,
					width: tokens.section.labelWidth,
					textAlign: "left",
				},
				'&[data-ranking-value="true"]': {
					right: 1,
					width: tokens.section.valueWidth,
					textAlign: "right",
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				left: 0,
				bottom: 0,
				width: "100%",
				height: tokens.actionsHeight,
				padding: 0,
				"& > .MuiButton-root": {
					position: "absolute",
					top: tokens.actions.buttonTop,
					width: tokens.actions.buttonWidth,
					minWidth: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					padding: 0,
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.actions.fontSize,
					fontWeight: 800,
					"&:first-of-type": {
						right: `calc(50% + ${tokens.actions.buttonGap / 2}px)`,
					},
					"&:nth-of-type(2)": {
						left: `calc(50% + ${tokens.actions.buttonGap / 2}px)`,
					},
				},
				'& > [aria-label="ライブグランプリランキングlock"]': {
					position: "absolute",
					left: `calc(50% + ${tokens.actions.buttonGap / 2}px)`,
					top: tokens.actions.buttonTop,
					width: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					background: tokens.colors.lock,
					mask: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					WebkitMask: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					pointerEvents: "none",
				},
			}),
		},
	},
};
