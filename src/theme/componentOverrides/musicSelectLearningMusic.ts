import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { musicSelectLearningMusicTokens } from "../musicSelectLearningMusicTokens";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const tokens = musicSelectLearningMusicTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="楽曲習得"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

const bodyText: CSSObject = {
	color: tokens.colors.text,
	fontFamily: '"Rodin Pro B", sans-serif',
	fontWeight: 700,
	lineHeight: 1,
};

export const musicSelectLearningMusicOverrides: Components<Theme> = {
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
					"& > .MuiDialogActions-root": {
						position: "absolute",
						inset: `${tokens.footer.top}px 0 auto`,
						width: tokens.popup.width,
						height: tokens.footer.height,
						padding: 0,
						transform: "none",
					},
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="楽曲習得をキャンセル"]':
						{
							left: tokens.footer.cancelLeft,
						},
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="楽曲習得を決定"]':
						{
							left: tokens.footer.okLeft,
						},
				},
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="楽曲習得"]': {
					position: "absolute",
					left: 0,
					top: tokens.body.top,
					width: tokens.body.width,
					height: tokens.body.height,
					maxHeight: "none",
					margin: 0,
					padding: 0,
					overflow: "hidden",
					"&::after": {
						position: "absolute",
						content: '""',
						left: tokens.divider.left,
						top: tokens.divider.top,
						width: tokens.divider.width,
						height: tokens.divider.height,
						background: tokens.colors.primary,
					},
				},
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinDialog({
				'&[data-learning-jacket="true"]': {
					position: "absolute",
					left: tokens.jacket.left,
					top: tokens.jacket.top,
					width: tokens.jacket.size,
					height: tokens.jacket.size,
					padding: 0,
					border: 0,
					borderRadius: 0,
					background: tokens.colors.text,
					boxShadow: "none",
					overflow: "visible",
				},
			}),
		},
	},
	MuiCardMedia: {
		styleOverrides: {
			root: withinDialog({
				'&[data-learning-jacket-image="true"]': {
					position: "absolute",
					inset: tokens.jacket.imageInset,
					background: `${tokens.colors.text} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinDialog({
				'&[data-learning-music-type="true"]': {
					position: "absolute",
					left: tokens.jacket.typeIconLeft,
					top: tokens.jacket.typeIconTop,
					width: tokens.jacket.typeIconSize,
					height: tokens.jacket.typeIconSize,
					borderRadius: 0,
					background: tokens.colors.text,
				},
				'&[data-learning-material-icon="true"]': {
					position: "relative",
					flex: `0 0 ${tokens.material.iconSize}px`,
					width: tokens.material.iconSize,
					height: tokens.material.iconSize,
					marginLeft: tokens.material.iconGap,
					borderRadius: 0,
					background: tokens.colors.text,
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinDialog({
				'&[data-learning-title="true"]': {
					...bodyText,
					position: "absolute",
					left: tokens.title.left,
					top: tokens.title.top,
					width: tokens.title.width,
					height: tokens.title.height,
					fontSize: tokens.title.fontSize,
					lineHeight: `${tokens.title.height}px`,
					textAlign: "center",
				},
				'&[data-learning-music-title="true"]': {
					...bodyText,
					position: "absolute",
					left: tokens.musicTitle.left,
					top: tokens.musicTitle.top,
					width: tokens.musicTitle.width,
					height: tokens.musicTitle.height,
					fontSize: tokens.musicTitle.fontSize,
					lineHeight: `${tokens.musicTitle.height}px`,
					textAlign: "center",
				},
				'&[data-learning-prompt="true"]': {
					...bodyText,
					position: "absolute",
					left: tokens.prompt.left,
					top: tokens.prompt.top,
					width: tokens.prompt.width,
					height: tokens.prompt.height,
					fontSize: tokens.prompt.fontSize,
					lineHeight: `${tokens.prompt.height}px`,
					textAlign: "center",
				},
				'&[data-learning-material-name="true"]': {
					...bodyText,
					flex: "0 0 auto",
					width: "max-content",
					height: tokens.material.height,
					marginLeft: tokens.material.nameLeft,
					fontSize: tokens.material.fontSize,
					lineHeight: `${tokens.material.height}px`,
				},
				'&[data-learning-current="true"], &[data-learning-separator="true"], &[data-learning-required="true"]':
					{
						...bodyText,
						position: "absolute",
						top: 0,
						height: tokens.material.height,
						fontSize: tokens.material.fontSize,
						lineHeight: `${tokens.material.height}px`,
					},
				'&[data-learning-current="true"]': {
					left: tokens.material.currentLeft,
					width: tokens.material.currentWidth,
					textAlign: "right",
				},
				'&[data-learning-separator="true"]': {
					left: tokens.material.separatorLeft,
					width: tokens.material.separatorWidth,
					textAlign: "center",
				},
				'&[data-learning-required="true"]': {
					left: tokens.material.requiredLeft,
					width: tokens.material.requiredWidth,
					textAlign: "left",
				},
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinDialog({
				'&[data-learning-material-heading="true"]': {
					position: "absolute",
					left: tokens.materialHeading.left,
					top: tokens.materialHeading.top,
					width: tokens.materialHeading.width,
					height: tokens.materialHeading.height,
					borderRadius: tokens.materialHeading.radius,
					background: tokens.colors.primary,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: 26,
					fontWeight: 700,
					"& .MuiChip-label": { padding: 0 },
				},
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="楽曲習得の必要素材"]': {
					position: "absolute",
					left: 0,
					top: tokens.material.top,
					width: tokens.body.width,
					height: tokens.material.height,
					margin: 0,
					padding: 0,
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinDialog({
				'.MuiList-root[aria-label="楽曲習得の必要素材"] &': {
					position: "relative",
					display: "flex",
					alignItems: "flex-start",
					width: tokens.body.width,
					height: tokens.material.height,
					margin: 0,
					padding: 0,
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				alignItems: "flex-start",
				justifyContent: "flex-start",
				"& > :not(style) ~ :not(style)": { marginLeft: 0 },
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="楽曲習得をキャンセル"], &[aria-label="楽曲習得を決定"]':
					{
						position: "absolute",
						top: tokens.footer.buttonTop,
						width: tokens.footer.buttonWidth,
						minWidth: tokens.footer.buttonWidth,
						height: tokens.footer.buttonHeight,
						padding: 0,
						border: 0,
						borderRadius: 0,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro B", sans-serif',
						fontWeight: 700,
						boxShadow: "none",
					},
				'&[aria-label="楽曲習得をキャンセル"]': {
					left: tokens.footer.cancelLeft,
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					fontSize: 30,
					"&::before, &::after": { display: "none" },
				},
				'&[aria-label="楽曲習得を決定"]': {
					left: tokens.footer.okLeft,
					background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
					fontSize: 36,
					"&::after": { display: "none" },
					"&.Mui-disabled": {
						color: tokens.colors.text,
						background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
						"&::before": {
							position: "absolute",
							content: '""',
							inset: 0,
							background: tokens.colors.lock,
							maskImage: rhythmGameOptionOkButtonImage,
							maskPosition: "center",
							maskRepeat: "no-repeat",
							maskSize: "100% 100%",
						},
					},
				},
			}),
		},
	},
};
