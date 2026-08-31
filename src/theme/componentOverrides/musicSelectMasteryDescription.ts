import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { musicSelectMasteryDescriptionTokens } from "../musicSelectMasteryDescriptionTokens";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const tokens = musicSelectMasteryDescriptionTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="楽曲マスタリーLv.について"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const musicSelectMasteryDescriptionOverrides: Components<Theme> = {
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
					'& > .MuiIconButton-root[aria-label="楽曲マスタリー説明を閉じる"]': {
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
					},
					"& > .MuiDialogTitle-root": {
						position: "absolute",
						left: tokens.title.left,
						top: tokens.body.top + tokens.title.top,
						width: tokens.title.width,
						height: tokens.title.height,
						margin: 0,
						padding: 0,
						border: 0,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro B", sans-serif',
						fontSize: tokens.title.fontSize,
						fontWeight: 700,
						lineHeight: `${tokens.title.height - tokens.title.lineHeight}px`,
						textAlign: "center",
						"&::after": {
							position: "absolute",
							content: '""',
							left: 0,
							top: tokens.title.height - tokens.title.lineHeight,
							width: tokens.title.width,
							height: tokens.title.lineHeight,
							background: tokens.colors.line,
						},
					},
					"& > .MuiDialogActions-root": {
						position: "absolute",
						left: 0,
						top: tokens.footer.top,
						width: tokens.popup.width,
						height: tokens.footer.height,
						padding: 0,
						transform: "none",
					},
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="楽曲マスタリー説明を閉じる"]':
						{
							position: "absolute",
							left: tokens.footer.buttonLeft,
							top: tokens.footer.buttonTop,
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
							boxShadow: "none",
							transform: "none",
							"&::before, &::after": { display: "none" },
						},
				},
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="楽曲マスタリーLv.について"]': {
					position: "absolute",
					left: 0,
					top: tokens.body.top,
					width: tokens.body.width,
					height: tokens.body.height,
					maxHeight: "none",
					margin: 0,
					padding: 0,
					overflow: "hidden",
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinDialog({
				'&[data-mastery-description="true"]': {
					position: "absolute",
					left: tokens.description.left,
					top: tokens.description.top,
					width: tokens.description.width,
					height: tokens.description.height,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.description.fontSize,
					fontWeight: 700,
					lineHeight: 1.2,
					textAlign: "left",
					whiteSpace: "pre-line",
				},
			}),
		},
	},
};
