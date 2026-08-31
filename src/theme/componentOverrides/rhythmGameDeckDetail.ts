import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	rhythmGameDeckDetailCardNoneImage,
	rhythmGameDeckDetailCardNonePlusImage,
	rhythmGameDeckDetailParamImages,
} from "../rhythmGameDeckDetailImages";
import { rhythmGameDeckDetailTokens } from "../rhythmGameDeckDetailTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const tokens = rhythmGameDeckDetailTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="デッキ詳細"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const rhythmGameDeckDetailOverrides: Components<Theme> = {
	MuiDialog: {
		styleOverrides: {
			paper: {
				[`&${paperSelector}`]: {
					...fitDialogToViewport(tokens.popup.width, tokens.popup.height),
					position: "relative",
					width: tokens.popup.width,
					minWidth: tokens.popup.width,
					maxWidth: "none",
					height: tokens.popup.height,
					maxHeight: "none",
					margin: 0,
					borderRadius: tokens.popup.radius,
					background: tokens.colors.paper,
					boxShadow: "0 0 12px 3px rgba(0, 0, 0, 0.3019607961177826)",
					overflow: "hidden",
					"&::before": { display: "none" },
					'& > .MuiDialogContent-root[aria-label="デッキ詳細"]': {
						maxHeight: "none",
					},
					"& > .MuiDialogActions-root": {
						position: "absolute",
						inset: `${tokens.footer.top}px 0 auto`,
						width: "100%",
						height: tokens.footer.height,
						padding: 0,
						transform: "none",
						alignItems: "center",
						justifyContent: "center",
					},
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="デッキ詳細を閉じる"]':
						{
							position: "relative",
							inset: "auto",
							transform: "none",
						},
				},
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="デッキ詳細"]': {
					boxSizing: "border-box",
					position: "absolute",
					left: 0,
					top: tokens.scroll.top,
					width: "100%",
					height: tokens.scroll.height,
					padding: `0 ${tokens.scroll.horizontalInset}px`,
					overflowX: "hidden",
					overflowY: "auto",
					scrollbarColor: `${tokens.colors.cell} transparent`,
					scrollbarWidth: "thin",
				},
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="デッキカード詳細"]': {
					boxSizing: "border-box",
					width: tokens.cell.width,
					margin: 0,
					padding: 0,
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinDialog({
				'&[data-deck-detail-cell="true"]': {
					boxSizing: "border-box",
					display: "flex",
					alignItems: "stretch",
					width: tokens.cell.width,
					height: tokens.cell.height,
					margin: `0 0 ${tokens.scroll.cellGap}px`,
					padding: 0,
					borderRadius: tokens.cell.radius,
					background: tokens.colors.cell,
					overflow: "hidden",
				},
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinDialog({
				'&[data-deck-card-info="true"]': {
					boxSizing: "border-box",
					display: "flex",
					alignItems: "center",
					gap: tokens.cell.infoGap,
					width: tokens.cell.infoWidth,
					height: tokens.cell.height,
					paddingLeft: tokens.cell.infoLeftPadding,
					borderRadius: `0 ${tokens.cell.infoRadius}px ${tokens.cell.infoRadius}px 0`,
					background: tokens.colors.cardInfo,
					boxShadow: "none",
					overflow: "hidden",
					'& > [data-deck-card-view="true"]': {
						position: "relative",
						flex: `0 0 ${tokens.card.width}px`,
						width: tokens.card.width,
						height: tokens.card.height,
						overflow: "hidden",
					},
					'& [data-deck-limit-break="true"]': {
						position: "absolute",
						right: 0,
						bottom: 0,
						width: tokens.card.limitBreakWidth,
						height: tokens.card.limitBreakHeight,
					},
					'& [data-deck-limit-break-icon="true"]': {
						position: "absolute",
						left: `calc(50% - ${tokens.card.limitBreakIconSize / 2}px)`,
						width: tokens.card.limitBreakIconSize,
						height: tokens.card.limitBreakIconSize,
						background: "center / contain no-repeat",
					},
				},
			}),
		},
	},
	MuiCardMedia: {
		styleOverrides: {
			root: withinDialog({
				'&[data-deck-card-image="true"]': {
					position: "absolute",
					inset: 0,
					display: "block",
					width: tokens.card.width,
					height: tokens.card.height,
					borderRadius: 6,
					background: `${rhythmGameDeckDetailCardNoneImage} center / 100% 100% no-repeat`,
					"&::after": {
						position: "absolute",
						content: '""',
						left: "50%",
						top: "50%",
						width: tokens.card.emptyPlusSize,
						height: tokens.card.emptyPlusSize,
						background: `${rhythmGameDeckDetailCardNonePlusImage} center / contain no-repeat`,
						transform: "translate(-50%, -50%)",
					},
					'&[data-card-empty="false"]': {
						"&::after": { display: "none" },
					},
				},
			}),
		},
	},
	MuiCardContent: {
		styleOverrides: {
			root: withinDialog({
				'&[data-deck-card-content="true"]': {
					boxSizing: "border-box",
					display: "flex",
					flexDirection: "column",
					gap: tokens.content.gap,
					width: tokens.content.width,
					height: tokens.cell.height,
					padding: `${tokens.content.topPadding}px 0 ${tokens.content.bottomPadding}px`,
					"&:last-child": {
						paddingBottom: tokens.content.bottomPadding,
					},
				},
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="カードパラメータ"]': {
					display: "flex",
					flex: "0 0 auto",
					alignItems: "center",
					justifyContent: "center",
					gap: tokens.content.gap,
					width: tokens.content.paramsWidth,
					height: tokens.content.paramsHeight,
				},
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinDialog({
				'&[data-deck-skill-title="true"]': {
					width: tokens.content.titleWidth,
					height: tokens.content.titleHeight,
					borderRadius: 100,
					background: tokens.colors.title,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: 16,
					fontWeight: 700,
				},
				"&[data-deck-param]": {
					position: "relative",
					width: tokens.content.paramWidth,
					height: tokens.content.paramsHeight,
					borderRadius: 30,
					background: tokens.colors.param,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: 20,
					fontWeight: 700,
					justifyContent: "flex-end",
					"&::before": {
						position: "absolute",
						content: '""',
						left: tokens.content.paramIconLeft,
						top: 8,
						width: tokens.content.paramIconWidth,
						height: tokens.content.paramIconWidth,
						background: "center / contain no-repeat",
					},
					'&[data-deck-param="smile"]::before': {
						backgroundImage: rhythmGameDeckDetailParamImages.smile,
					},
					'&[data-deck-param="pure"]::before': {
						backgroundImage: rhythmGameDeckDetailParamImages.pure,
					},
					'&[data-deck-param="cool"]::before': {
						backgroundImage: rhythmGameDeckDetailParamImages.cool,
					},
					'&[data-deck-param="mental"]::before': {
						backgroundImage: rhythmGameDeckDetailParamImages.mental,
					},
					"& .MuiChip-label": {
						boxSizing: "border-box",
						width:
							tokens.content.paramTextWidth + tokens.content.paramTextRight,
						padding: `0 ${tokens.content.paramTextRight}px 0 0`,
						textAlign: "right",
					},
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinDialog({
				'&[data-deck-card-order="true"]': {
					display: "flex",
					flex: `0 0 ${tokens.cell.orderWidth}px`,
					alignItems: "center",
					justifyContent: "center",
					width: tokens.cell.orderWidth,
					height: tokens.cell.height,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.cell.orderFontSize,
					fontWeight: 800,
				},
				'&[data-deck-description="true"]': {
					boxSizing: "border-box",
					width: tokens.content.width,
					minHeight: tokens.content.descriptionMinHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Noto Sans JP", sans-serif',
					fontSize: 20,
					fontWeight: 500,
					lineHeight: 1.4,
					whiteSpace: "pre-line",
				},
				'&[data-deck-card-ap="true"]': {
					position: "absolute",
					left: 0,
					top: 0,
					width: tokens.card.apSize,
					height: tokens.card.apSize,
					color: tokens.colors.text,
					fontFamily: '"Noto Sans JP", sans-serif',
					fontSize: tokens.card.apFontSize,
					fontWeight: 500,
					lineHeight: `${tokens.card.apSize}px`,
					textAlign: "center",
				},
				'&[data-deck-card-level="true"]': {
					position: "absolute",
					left: tokens.card.levelLeft,
					top: tokens.card.levelTop,
					width: tokens.card.levelWidth,
					height: tokens.card.levelHeight,
					color: tokens.colors.text,
					fontFamily: '"Noto Sans JP", sans-serif',
					fontSize: tokens.card.levelFontSize,
					fontWeight: 500,
					lineHeight: `${tokens.card.levelHeight}px`,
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
				top: tokens.footer.top,
				width: "100%",
				height: tokens.footer.height,
				padding: 0,
				justifyContent: "center",
				alignItems: "center",
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="デッキ詳細を閉じる"]': {
					width: tokens.footer.buttonWidth,
					minWidth: tokens.footer.buttonWidth,
					height: tokens.footer.buttonHeight,
					padding: 0,
					border: 0,
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: 30,
					fontWeight: 700,
					boxShadow: "none",
					"&::before, &::after": { display: "none" },
				},
			}),
		},
	},
};
