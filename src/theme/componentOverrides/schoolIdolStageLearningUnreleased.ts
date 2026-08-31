import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { schoolIdolStageLearningLiveUnopenedTokens as liveUnopenedTokens } from "../schoolIdolStageLearningLiveUnopenedTokens";
import { schoolIdolStageLearningUnreleasedTokens as tokens } from "../schoolIdolStageLearningUnreleasedTokens";
import { fitDialogToViewport } from "./dialogViewport";

const unreleasedCondition =
	':has(> .MuiDialogContent-root[aria-label="未解放難易度"])';
const liveUnopenedCondition =
	':has(> .MuiDialogContent-root[aria-label="楽曲未習得"])';
const paperSelector = `.MuiDialog-paper:is(${unreleasedCondition}, ${liveUnopenedCondition})`;
const liveUnopenedPaperSelector = `.MuiDialog-paper${liveUnopenedCondition}`;
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinLiveUnopenedDialog = (style: CSSObject): CSSObject => ({
	[`${liveUnopenedPaperSelector} &`]: style,
});
const centeredText: CSSObject = {
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	margin: 0,
	padding: 0,
	fontFamily: '"Rodin Pro EB", sans-serif',
	fontWeight: 800,
	lineHeight: 1,
	textAlign: "center",
};

export const schoolIdolStageLearningUnreleasedOverrides: Components<Theme> = {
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
					padding: 0,
					borderRadius: 0,
					background: "transparent",
					boxShadow: "none",
					overflow: "visible",
					"&::before": {
						content: '""',
						position: "absolute",
						zIndex: -1,
						inset: 0,
						boxSizing: "border-box",
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: tokens.popup.borderWidth,
						borderImageSource: tokens.popup.backgroundImage,
						borderImageSlice: tokens.popup.borderSlice,
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
					},
				},
				[`&${liveUnopenedPaperSelector}`]: {
					...fitDialogToViewport(
						liveUnopenedTokens.popup.width,
						liveUnopenedTokens.popup.height,
					),
					height: liveUnopenedTokens.popup.height,
				},
			},
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: withinDialog({
				...centeredText,
				position: "absolute",
				left: tokens.title.left,
				top: tokens.title.top,
				width: tokens.title.width,
				height: tokens.title.height,
				color: tokens.colors.manualText,
				fontSize: tokens.title.fontSize,
				WebkitTextStroke: `1px ${tokens.title.outlineColor}`,
				textShadow: `1px 3px 0 ${tokens.title.outlineColor}`,
				"&::after": {
					content: '""',
					position: "absolute",
					left: tokens.line.left - tokens.title.left,
					top: tokens.line.firstTop - tokens.title.top,
					width: tokens.line.width,
					height: tokens.line.height,
					background: `${tokens.line.image} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				...withinDialog({
					'&[aria-label="未解放難易度"], &[aria-label="楽曲未習得"]': {
						position: "absolute",
						inset: 0,
						width: tokens.popup.width,
						height: tokens.popup.height,
						maxHeight: "none",
						margin: 0,
						padding: 0,
						border: 0,
						borderImageSource: "none",
						overflow: "visible",
						"&::after": {
							content: '""',
							position: "absolute",
							left: tokens.line.secondLeft,
							top: tokens.line.secondTop,
							width: tokens.line.width,
							height: tokens.line.height,
							background: `${tokens.line.image} center / 100% 100% no-repeat`,
						},
						"& > .MuiTypography-root": {
							...centeredText,
							position: "absolute",
							left: tokens.message.left,
							top: tokens.message.top,
							width: tokens.message.width,
							height: tokens.message.height,
							color: tokens.colors.message,
							fontSize: tokens.message.yellowFontSize,
						},
						'& > .MuiTypography-root[data-button-type="blue"]': {
							fontSize: tokens.message.blueFontSize,
						},
					},
				}),
				...withinLiveUnopenedDialog({
					'&[aria-label="楽曲未習得"]': {
						height: liveUnopenedTokens.popup.height,
						"&::after": {
							left: liveUnopenedTokens.line.secondLeft,
							top: liveUnopenedTokens.line.secondTop,
						},
						"& > .MuiTypography-root": {
							left: liveUnopenedTokens.message.left,
							top: liveUnopenedTokens.message.top,
							width: liveUnopenedTokens.message.width,
							height: liveUnopenedTokens.message.height,
							color: tokens.colors.manualText,
							fontSize: liveUnopenedTokens.message.fontSize,
							whiteSpace: "pre-line",
						},
					},
				}),
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: {
				...withinDialog({
					position: "absolute",
					left: 0,
					top: tokens.footer.top,
					width: tokens.popup.width,
					height: tokens.footer.height,
					padding: 0,
					transform: "none",
					"& > .MuiButton-root.MuiButton-root": {
						...centeredText,
						position: "absolute",
						left: `${tokens.footer.buttonLeft}px !important`,
						top: `${tokens.footer.buttonTop}px !important`,
						width: tokens.footer.buttonWidth,
						minWidth: tokens.footer.buttonWidth,
						height: tokens.footer.buttonHeight,
						color: tokens.colors.manualText,
						fontSize: tokens.footer.buttonFontSize,
						WebkitTextStroke: `1px ${tokens.footer.yellowOutlineColor}`,
						background: "transparent !important",
						"&::before": {
							content: '""',
							display: "block !important",
							boxSizing: "border-box",
							inset: 0,
							borderStyle: "solid",
							borderColor: "transparent",
							borderWidth: tokens.footer.buttonBorderWidth,
							borderImageSource: tokens.footer.yellowImage,
							borderImageSlice: tokens.footer.buttonBorderSlice,
						},
						"&::after": { display: "none" },
						"&.MuiButton-colorSecondary": {
							WebkitTextStrokeColor: tokens.footer.blueOutlineColor,
							"&::before": {
								borderImageSource: tokens.footer.blueImage,
							},
						},
					},
				}),
				...withinLiveUnopenedDialog({
					top: liveUnopenedTokens.footer.top,
					"& > .MuiButton-root.MuiButton-root": {
						paddingBottom: liveUnopenedTokens.footer.buttonLabelBottomPadding,
					},
				}),
			},
		},
	},
};
