import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { musicSelectCampaignTokens } from "../musicSelectCampaignTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const tokens = musicSelectCampaignTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="開催中のキャンペーン"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const musicSelectCampaignOverrides: Components<Theme> = {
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
					'& > .MuiDialogContent-root[aria-label="開催中のキャンペーン"]': {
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
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="キャンペーン一覧を閉じる"]':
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
				'&[aria-label="開催中のキャンペーン"]': {
					position: "absolute",
					inset: 0,
					width: "100%",
					height: "100%",
					padding: 0,
					overflow: "hidden",
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinDialog({
				'&[data-campaign-heading="true"]': {
					position: "absolute",
					left: tokens.heading.left,
					top: tokens.heading.top,
					width: tokens.heading.width,
					height: tokens.heading.height,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.heading.fontSize,
					fontWeight: 800,
					lineHeight: `${tokens.heading.height}px`,
					textAlign: "center",
				},
				'&[data-campaign-detail="true"]': {
					position: "absolute",
					left: tokens.cell.detailLeft,
					top: tokens.cell.detailTop,
					width: tokens.cell.detailWidth,
					height: tokens.cell.detailHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.cell.detailFontSize,
					fontWeight: 700,
					lineHeight: 1.2,
					whiteSpace: "pre-line",
				},
				'&[data-campaign-limit="true"]': {
					position: "absolute",
					left: tokens.cell.limitLeft,
					top: tokens.cell.limitTop,
					width: tokens.cell.limitWidth,
					height: tokens.cell.limitHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.cell.limitFontSize,
					fontWeight: 700,
					lineHeight: `${tokens.cell.limitHeight}px`,
					textAlign: "right",
				},
			}),
		},
	},
	MuiDivider: {
		styleOverrides: {
			root: withinDialog({
				'&[data-campaign-divider="true"]': {
					position: "absolute",
					left: tokens.divider.left,
					top: tokens.divider.top,
					width: tokens.divider.width,
					height: tokens.divider.height,
					border: 0,
					background: tokens.colors.primary,
				},
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="キャンペーン一覧"]': {
					boxSizing: "border-box",
					position: "absolute",
					left: tokens.scroll.left,
					top: tokens.scroll.top,
					width: tokens.scroll.width,
					height: tokens.scroll.height,
					margin: 0,
					padding: `0 4px 0 ${tokens.scroll.cellLeft}px`,
					overflowX: "hidden",
					overflowY: "auto",
					scrollbarColor: `${tokens.colors.primary} transparent`,
					scrollbarWidth: "thin",
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinDialog({
				'&[data-campaign-cell="true"]': {
					position: "relative",
					boxSizing: "border-box",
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
	MuiAvatar: {
		styleOverrides: {
			root: withinDialog({
				'&[data-campaign-icon="true"]': {
					position: "absolute",
					left: tokens.cell.iconLeft,
					top: tokens.cell.iconTop,
					width: tokens.cell.iconSize,
					height: tokens.cell.iconSize,
					borderRadius: 0,
					background: "transparent",
					objectFit: "contain",
				},
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinDialog({
				'&[data-campaign-title="true"]': {
					position: "absolute",
					left: tokens.cell.titleLeft,
					top: tokens.cell.titleTop,
					width: tokens.cell.titleWidth,
					height: tokens.cell.titleHeight,
					borderRadius: 100,
					background: tokens.colors.primary,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.cell.titleFontSize,
					fontWeight: 800,
					justifyContent: "flex-start",
					"& .MuiChip-label": {
						width: tokens.cell.titleWidth - tokens.cell.titleInset * 2,
						padding: `0 ${tokens.cell.titleInset}px`,
						textAlign: "left",
					},
				},
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="キャンペーン一覧を閉じる"]': {
					width: tokens.footer.buttonWidth,
					minWidth: tokens.footer.buttonWidth,
					height: tokens.footer.buttonHeight,
					padding: 0,
					border: 0,
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: 30,
					fontWeight: 800,
					boxShadow: "none",
					"&::before, &::after": { display: "none" },
				},
			}),
		},
	},
};
