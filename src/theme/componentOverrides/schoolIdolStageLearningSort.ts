import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { schoolIdolStageLearningSortTokens as tokens } from "../schoolIdolStageLearningSortTokens";
import { fitDialogToViewport } from "./dialogViewport";

const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="表示設定"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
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

export const schoolIdolStageLearningSortOverrides: Components<Theme> = {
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
						left: tokens.popup.windowLeft,
						top: tokens.popup.windowTop,
						boxSizing: "border-box",
						width: tokens.popup.windowWidth,
						height: tokens.popup.windowHeight,
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: tokens.popup.windowBorderWidth,
						borderImageSource: tokens.popup.windowImage,
						borderImageSlice: tokens.popup.windowBorderSlice,
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
					},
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
				color: tokens.colors.savedText,
				fontSize: tokens.title.fontSize,
				WebkitTextStroke: `1px ${tokens.title.outlineColor}`,
				textShadow: `1px 3px 0 ${tokens.title.outlineColor}`,
				"&::before, &::after": {
					content: '""',
					position: "absolute",
					left: tokens.line.left - tokens.title.left,
					width: tokens.line.width,
					height: tokens.line.height,
					background: `${tokens.line.image} center / 100% 100% no-repeat`,
				},
				"&::before": { top: tokens.line.top[0] - tokens.title.top },
				"&::after": { top: tokens.line.top[1] - tokens.title.top },
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="表示設定"]': {
					position: "absolute",
					left: tokens.options.left,
					top: tokens.options.top,
					width: tokens.options.width,
					height: tokens.options.height,
					maxHeight: "none",
					margin: 0,
					padding: 0,
					border: 0,
					borderImageSource: "none",
					overflow: "visible",
				},
			}),
		},
	},
	MuiFormGroup: {
		styleOverrides: {
			root: withinDialog({
				"&[data-learning-sort-options]": {
					display: "grid",
					gridTemplateColumns: `repeat(2, ${tokens.options.cellWidth}px)`,
					gridAutoRows: `${tokens.options.cellHeight}px`,
					width: tokens.options.width,
					height: tokens.options.height,
					paddingLeft: tokens.options.paddingLeft,
				},
			}),
		},
	},
	MuiFormControlLabel: {
		styleOverrides: {
			root: withinDialog({
				width: tokens.options.cellWidth,
				height: tokens.options.cellHeight,
				margin: 0,
				"& > .MuiTypography-root": {
					color: tokens.colors.manualText,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.options.fontSize,
					fontWeight: 800,
					lineHeight: 1,
				},
			}),
		},
	},
	MuiRadio: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				width: tokens.options.radioSize,
				height: tokens.options.radioSize,
				padding: 0,
				background: `${tokens.options.radioOffImage} center / 100% 100% no-repeat`,
				"&.Mui-checked": {
					background: `${tokens.options.radioOnImage} center / 100% 100% no-repeat`,
				},
				"&:hover": { backgroundColor: "transparent" },
				"& .MuiSvgIcon-root": { display: "none" },
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				inset: 0,
				width: tokens.popup.width,
				height: tokens.popup.height,
				padding: 0,
				transform: "none",
				pointerEvents: "none",
				"& > .MuiButton-root.MuiButton-root": {
					...centeredText,
					position: "absolute",
					top: `${tokens.actions.top}px !important`,
					width: tokens.actions.buttonWidth,
					minWidth: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					color: tokens.colors.manualText,
					fontSize: tokens.actions.fontSize,
					WebkitTextStroke: `1px ${tokens.actions.yellowOutlineColor}`,
					background: "transparent !important",
					pointerEvents: "auto",
					"&::before": {
						content: '""',
						display: "block !important",
						boxSizing: "border-box",
						inset: 0,
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: tokens.actions.borderWidth,
						borderImageSource: tokens.actions.yellowImage,
						borderImageSlice: tokens.actions.borderSlice,
					},
					"&::after": { display: "none" },
					"&:nth-of-type(1)": {
						left: `${tokens.actions.left[0]}px !important`,
					},
					"&:nth-of-type(2)": {
						left: `${tokens.actions.left[1]}px !important`,
					},
					"&:nth-of-type(3)": {
						left: `${tokens.actions.left[2]}px !important`,
						color: tokens.colors.savedText,
						WebkitTextStrokeColor: tokens.actions.blueOutlineColor,
						"&::before": { borderImageSource: tokens.actions.blueImage },
					},
				},
			}),
		},
	},
};
