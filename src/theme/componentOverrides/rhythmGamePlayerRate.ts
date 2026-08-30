import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { rhythmGamePlayerRateTokens } from "../rhythmGamePlayerRateTokens";

const tokens = rhythmGamePlayerRateTokens;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperWidthMd:not(.MuiDialog-paperFullWidth)";
const withinPlayerRateDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinPlayerRateCard = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiListItem-root > .MuiCard-root > &`]: style,
});
const withinPlayerRateContentList = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root > &`]: style,
});

export const rhythmGamePlayerRateOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinPlayerRateDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: tokens.header.titleLeft,
				top: tokens.header.titleTop,
				width: tokens.header.titleWidth,
				height: tokens.header.titleHeight,
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.header.titleFontSize,
				fontWeight: 800,
				lineHeight: 1,
				textAlign: "center",
				"&::after": {
					content: '""',
					position: "absolute",
					left: tokens.header.lineLeft - tokens.header.titleLeft,
					top: tokens.header.lineTop - tokens.header.titleTop,
					width: tokens.header.lineWidth,
					height: tokens.header.lineHeight,
					background: tokens.colors.accent,
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinPlayerRateDialog({
				boxSizing: "border-box",
				position: "absolute",
				inset: `0 0 ${tokens.popup.height - tokens.actions.top}px`,
				width: "100%",
				height: tokens.actions.top,
				margin: 0,
				padding: 0,
				border: 0,
				background: "transparent",
				overflow: "visible",
				"& > .MuiStack-root": {
					boxSizing: "border-box",
					position: "absolute",
					left: tokens.summary.left,
					top: tokens.summary.top,
					width: tokens.summary.width,
					height: tokens.summary.height,
				},
				"& > .MuiStack-root > .MuiTypography-h6": {
					position: "absolute",
					left: 0,
					top: (tokens.summary.height - tokens.summary.labelHeight) / 2,
					width: tokens.summary.labelWidth,
					height: tokens.summary.labelHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.summary.labelFontSize,
					fontWeight: 800,
					lineHeight: 1,
				},
				"& > .MuiStack-root > .MuiTypography-body1": {
					position: "absolute",
					left: tokens.summary.valueLeft,
					top: (tokens.summary.height - tokens.summary.valueHeight) / 2,
					width: tokens.summary.valueWidth,
					height: tokens.summary.valueHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.summary.valueFontSize,
					fontWeight: 800,
					lineHeight: 1,
				},
				"& > .MuiStack-root > .MuiButton-root": {
					boxSizing: "border-box",
					position: "absolute",
					right: 0,
					top: 0,
					width: tokens.summary.sortWidth,
					minWidth: tokens.summary.sortWidth,
					height: tokens.summary.sortHeight,
					padding: 0,
					border: "2px solid rgb(52 45 47 / 66.66666865348816%)",
					borderRadius: 30,
					background: tokens.colors.cell,
					boxShadow: "0 0 20px rgb(52 45 47 / 23.52941185235977%)",
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.summary.sortFontSize,
					fontWeight: 800,
					lineHeight: 1,
					textTransform: "none",
					"&::before, &::after": { display: "none" },
					"&:hover": { background: tokens.colors.cell },
				},
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinPlayerRateContentList({
				boxSizing: "border-box",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				position: "absolute",
				left: 0,
				top: tokens.scroll.top,
				width: tokens.scroll.width,
				height: tokens.scroll.height,
				margin: 0,
				padding: `2.535003662109375px ${tokens.scroll.paddingInline}px`,
				gap: tokens.scroll.cellGap,
				overflowX: "hidden",
				overflowY: "auto",
				"&::-webkit-scrollbar": { width: 18 },
				"&::-webkit-scrollbar-track": { background: "transparent" },
				"&::-webkit-scrollbar-thumb": {
					border: "0 5px solid transparent",
					borderRadius: 100,
					background: tokens.colors.accent,
					backgroundClip: "padding-box",
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinPlayerRateDialog({
				boxSizing: "border-box",
				flex: "0 0 auto",
				width: tokens.cell.width,
				height: tokens.cell.height,
				minHeight: tokens.cell.height,
				padding: 0,
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinPlayerRateDialog({
				boxSizing: "border-box",
				position: "relative",
				width: tokens.cell.width,
				height: tokens.cell.height,
				border: 0,
				borderRadius: tokens.cell.borderRadius,
				background: tokens.colors.cell,
				boxShadow: "none",
				overflow: "hidden",
				"&.MuiCard-outlined > .MuiAvatar-rounded": { display: "none" },
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinPlayerRateCard({
				position: "absolute",
				padding: 0,
				"&.MuiAvatar-rounded": {
					left: tokens.cell.jacketLeft,
					top: tokens.cell.jacketTop,
					width: tokens.cell.jacketSize,
					height: tokens.cell.jacketSize,
					borderRadius: 0,
					background: tokens.colors.jacketPlaceholder,
				},
				"&.MuiAvatar-square": {
					left: tokens.cell.songTypeLeft,
					top: tokens.cell.songTypeTop,
					width: tokens.cell.songTypeSize,
					height: tokens.cell.songTypeSize,
					background: "transparent",
				},
			}),
		},
	},
	MuiListItemText: {
		styleOverrides: {
			root: withinPlayerRateCard({
				position: "absolute",
				left: tokens.cell.titleLeft,
				top: tokens.cell.titleTop,
				width: tokens.cell.titleWidth,
				height: tokens.cell.titleHeight,
				margin: 0,
				padding: 0,
				overflow: "hidden",
			}),
			primary: withinPlayerRateCard({
				display: "block",
				width: "max-content",
				minWidth: "100%",
				height: tokens.cell.titleHeight,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.cell.titleFontSize,
				fontWeight: 700,
				lineHeight: 1,
				whiteSpace: "nowrap",
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinPlayerRateCard({
				boxSizing: "border-box",
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontWeight: 700,
				"&.MuiChip-filled": {
					position: "absolute",
					left: tokens.cell.difficultyLeft,
					top: tokens.cell.difficultyTop,
					width: tokens.cell.difficultyWidth,
					height: tokens.cell.difficultyHeight,
					borderRadius: "100px 100px 0 100px",
					fontSize: tokens.cell.difficultyFontSize,
				},
				"&.MuiChip-filled.MuiChip-colorInfo": {
					background: tokens.colors.difficulty.normal,
				},
				"&.MuiChip-filled.MuiChip-colorWarning": {
					background: tokens.colors.difficulty.hard,
				},
				"&.MuiChip-filled.MuiChip-colorError": {
					background: tokens.colors.difficulty.expert,
				},
				"&.MuiChip-filled.MuiChip-colorSecondary": {
					background: tokens.colors.difficulty.master,
				},
				"&.MuiChip-filled.MuiChip-colorDefault": {
					background: tokens.colors.defaultText,
				},
				"&.MuiChip-outlined": {
					position: "absolute",
					top: tokens.cell.metrics[0].top,
					height: tokens.cell.metricHeight,
					border: 0,
					borderRadius: tokens.cell.metricRadius,
					background: tokens.colors.metric,
				},
				"&.MuiChip-outlined.MuiChip-colorPrimary": {
					left: tokens.cell.metrics[0].left,
					width: tokens.cell.metrics[0].labelWidth,
					fontSize: tokens.cell.metricLabelFontSizes[0],
				},
				"&.MuiChip-outlined.MuiChip-colorSecondary": {
					left: tokens.cell.metrics[1].left,
					width: tokens.cell.metrics[1].labelWidth,
					fontSize: tokens.cell.metricLabelFontSizes[1],
				},
				"&.MuiChip-outlined.MuiChip-colorSuccess": {
					left: tokens.cell.metrics[2].left,
					width: tokens.cell.metrics[2].labelWidth,
					fontSize: tokens.cell.metricLabelFontSizes[2],
				},
				"& .MuiChip-label": { padding: 0 },
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinPlayerRateCard({
				position: "absolute",
				top: tokens.cell.metrics[0].top + tokens.cell.metricValueTop,
				height: tokens.cell.metricValueHeight,
				margin: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.cell.metricValueFontSize,
				fontWeight: 700,
				lineHeight: 1,
				whiteSpace: "nowrap",
				"&.MuiTypography-body1": {
					left: tokens.cell.metrics[0].left + tokens.cell.metrics[0].valueLeft,
					width: tokens.cell.metrics[0].valueWidth,
				},
				"&.MuiTypography-body2": {
					left: tokens.cell.metrics[1].left + tokens.cell.metrics[1].valueLeft,
					width: tokens.cell.metrics[1].valueWidth,
				},
				"&.MuiTypography-subtitle1": {
					left: tokens.cell.metrics[2].left + tokens.cell.metrics[2].valueLeft,
					width: tokens.cell.metrics[2].valueWidth,
				},
			}),
		},
	},
	MuiMenu: {
		defaultProps: { transitionDuration: 0 },
		styleOverrides: {
			paper: withinPlayerRateDialog({
				position: "absolute",
				left: `${tokens.sortMenu.left}px !important`,
				top: `${tokens.sortMenu.top}px !important`,
				width: tokens.sortMenu.width,
				height: tokens.sortMenu.height,
				maxHeight: tokens.sortMenu.height,
				margin: 0,
				borderRadius: tokens.sortMenu.borderRadius,
				background: tokens.colors.cell,
				boxShadow: tokens.sortMenu.shadow,
				overflow: "hidden",
			}),
			list: withinPlayerRateDialog({ padding: 0 }),
		},
	},
	MuiMenuItem: {
		styleOverrides: {
			root: withinPlayerRateDialog({
				boxSizing: "border-box",
				width: tokens.sortMenu.width,
				minHeight: tokens.sortMenu.itemHeight,
				height: tokens.sortMenu.itemHeight,
				padding: 0,
				borderRadius: 0,
				background: tokens.colors.cell,
				color: tokens.colors.defaultText,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.sortMenu.fontSize,
				fontWeight: 800,
				lineHeight: 1,
				WebkitTextStroke: 0,
				justifyContent: "center",
				"&:first-of-type": {
					borderRadius: `${tokens.sortMenu.borderRadius}px ${tokens.sortMenu.borderRadius}px 0 0`,
				},
				"&:last-of-type": {
					borderRadius: `0 0 ${tokens.sortMenu.borderRadius}px ${tokens.sortMenu.borderRadius}px`,
				},
				"&:hover, &.Mui-focusVisible": { background: tokens.colors.cell },
				"&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
					{
						background: tokens.colors.cell,
						color: tokens.colors.positive,
					},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinPlayerRateDialog({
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
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.actions.fontSize,
					fontWeight: 800,
					lineHeight: 1,
					"&::before, &::after": { display: "none" },
					"&:hover": {
						background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					},
					"&:active": { transform: "scale(0.9)" },
				},
			}),
		},
	},
};
