import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { musicSelectEventListTokens } from "../musicSelectEventListTokens";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const tokens = musicSelectEventListTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="イベント一覧"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const musicSelectEventListOverrides: Components<Theme> = {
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
					'& > .MuiDialogContent-root[aria-label="イベント一覧"]': {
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
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="イベント一覧を閉じる"]':
						{
							position: "relative",
							inset: "auto",
							transform: "none",
						},
				},
			},
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				left: tokens.title.left,
				top: tokens.title.top,
				width: tokens.title.width,
				height: tokens.title.height,
				margin: 0,
				padding: 0,
				border: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.title.fontSize,
				fontWeight: 800,
				lineHeight: `${tokens.title.labelHeight}px`,
				textAlign: "center",
				"&::after": {
					position: "absolute",
					content: '""',
					left: 0,
					top: tokens.title.lineTop,
					width: tokens.title.width,
					height: tokens.title.lineHeight,
					background: tokens.colors.primary,
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="イベント一覧"]': {
					position: "absolute",
					left: tokens.scroll.left,
					top: tokens.scroll.top,
					width: tokens.scroll.width,
					height: tokens.scroll.height,
					padding: 0,
					overflow: "hidden",
					'& > .MuiImageList-root[aria-label="イベント"]': {
						boxSizing: "border-box",
						position: "absolute",
						inset: 0,
						display: "flex",
						flexDirection: "column",
						alignItems: "flex-start",
						rowGap: `${tokens.scroll.gap}px !important`,
						width: tokens.scroll.width,
						height: tokens.scroll.height,
						margin: 0,
						padding: `${tokens.scroll.paddingTop}px ${tokens.scroll.paddingRight}px ${tokens.scroll.paddingBottom}px ${tokens.scroll.paddingLeft}px`,
						overflowX: "hidden",
						overflowY: "auto",
						scrollbarColor: `${tokens.colors.primary} transparent`,
						scrollbarWidth: "thin",
					},
					'& > .MuiImageList-root[aria-label="イベント"] > .MuiImageListItem-root[data-event-cell="true"]':
						{
							flex: `0 0 ${tokens.cell.height}px`,
							width: `${tokens.cell.width}px !important`,
							minWidth: tokens.cell.width,
							maxWidth: tokens.cell.width,
							height: `${tokens.cell.height}px !important`,
							overflow: "visible",
						},
				},
			}),
		},
	},
	MuiImageList: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="イベント"]': {
					boxSizing: "border-box",
					display: "flex",
					flexDirection: "column",
					alignItems: "flex-start",
					rowGap: `${tokens.scroll.gap}px !important`,
					width: "100%",
					height: "100%",
					margin: 0,
					padding: `${tokens.scroll.paddingTop}px ${tokens.scroll.paddingRight}px ${tokens.scroll.paddingBottom}px ${tokens.scroll.paddingLeft}px`,
					overflowX: "hidden",
					overflowY: "auto",
					scrollbarColor: `${tokens.colors.primary} transparent`,
					scrollbarWidth: "thin",
				},
			}),
		},
	},
	MuiImageListItem: {
		styleOverrides: {
			root: withinDialog({
				'&[data-event-cell="true"]': {
					flex: `0 0 ${tokens.cell.height}px`,
					width: tokens.cell.width,
					minWidth: tokens.cell.width,
					maxWidth: tokens.cell.width,
					height: `${tokens.cell.height}px !important`,
					overflow: "visible",
				},
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinDialog({
				'&[data-event-card="true"]': {
					position: "relative",
					width: tokens.cell.width,
					height: tokens.cell.height,
					padding: 0,
					borderRadius: tokens.cell.radius,
					background: tokens.colors.cell,
					boxShadow: "0 0 8.77px rgba(0, 0, 0, 0.12941177189350128)",
					overflow: "hidden",
					'&[data-event-locked="true"]::after': {
						position: "absolute",
						zIndex: 2,
						content: '""',
						inset: 0,
						borderRadius: tokens.cell.radius,
						background: tokens.colors.lock,
					},
				},
			}),
		},
	},
	MuiCardMedia: {
		styleOverrides: {
			root: withinDialog({
				'&[data-event-logo="true"]': {
					position: "absolute",
					inset: 0,
					width: tokens.cell.width,
					height: tokens.cell.height,
					background: "transparent center / 100% 100% no-repeat",
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinDialog({
				'&[data-event-lock-label="true"]': {
					position: "absolute",
					zIndex: 3,
					inset: 0,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.cell.lockFontSize,
					fontWeight: 800,
					letterSpacing: "-0.06em",
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="イベント一覧を上から閉じる"]': {
					position: "absolute",
					zIndex: 3,
					left: tokens.headerClose.left,
					top: tokens.headerClose.top,
					width: tokens.headerClose.size,
					height: tokens.headerClose.size,
					padding: 0,
					borderRadius: 0,
					background: `${rhythmGameAutoConfigCloseImage} center / contain no-repeat`,
				},
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="イベント一覧を閉じる"]': {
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
