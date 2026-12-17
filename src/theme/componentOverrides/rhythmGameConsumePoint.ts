import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	rhythmGameConsumePointCloseImage,
	rhythmGameConsumePointMaxImage,
	rhythmGameConsumePointMinImage,
} from "../rhythmGameConsumePointImages";
import { rhythmGameConsumePointTokens } from "../rhythmGameConsumePointTokens";
import {
	rhythmGameStaminaSiscaDotImage,
	rhythmGameStaminaSiscaShineImage,
} from "../rhythmGameStaminaSiscaImages";

const tokens = rhythmGameConsumePointTokens;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperFullWidth.MuiDialog-paperWidthLg";
const withinConsumePointDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinConsumePointContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root &`]: style,
});

export const rhythmGameConsumePointOverrides: Components<Theme> = {
	MuiIconButton: {
		styleOverrides: {
			root: withinConsumePointDialog({
				position: "absolute",
				top: tokens.close.top,
				right: tokens.close.right,
				width: tokens.close.size,
				height: tokens.close.size,
				padding: 0,
				borderRadius: 0,
				backgroundColor: "#7b7b7b",
				mask: `${rhythmGameConsumePointCloseImage} center / 100% 100% no-repeat`,
				WebkitMask: `${rhythmGameConsumePointCloseImage} center / 100% 100% no-repeat`,
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinConsumePointDialog({
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				margin: 0,
				padding: 0,
				border: 0,
				background: "transparent",
				overflow: "hidden",
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinConsumePointContent({
				position: "absolute",
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontWeight: 800,
				lineHeight: 1,
				textAlign: "center",
				"&.MuiTypography-h6": {
					color: tokens.colors.dark,
					left: 0,
					top: tokens.description.containerTop + tokens.description.lineTop[0],
					width: "100%",
					height: tokens.description.height,
					fontSize: tokens.description.fontSize[0],
				},
				"&.MuiTypography-subtitle1": {
					color: tokens.colors.limit,
					left: 0,
					top: tokens.description.containerTop + tokens.description.lineTop[1],
					width: "100%",
					height: tokens.description.height,
					fontSize: tokens.description.fontSize[1],
				},
				"&.MuiTypography-h5": {
					left: tokens.selection.pointLeft,
					top: tokens.selection.pointTop,
					width: tokens.selection.pointWidth,
					height: tokens.selection.pointHeight,
					borderRadius: 45,
					background: tokens.colors.dark,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.selection.pointFontSize,
					lineHeight: `${tokens.selection.pointHeight}px`,
				},
				"&.MuiTypography-caption": {
					color: tokens.colors.caution,
					left: 0,
					top: tokens.reward.cautionTop,
					width: "100%",
					height: tokens.reward.cautionHeight,
					fontSize: tokens.reward.cautionFontSize,
					letterSpacing: -1,
				},
			}),
		},
	},
	MuiButtonGroup: {
		styleOverrides: {
			root: withinConsumePointContent({
				position: "absolute",
				inset: 0,
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinConsumePointContent({
				position: "absolute",
				height: tokens.selection.buttonHeight,
				minWidth: 0,
				margin: 0,
				padding: 0,
				border: `4px solid ${tokens.colors.dark}`,
				borderRadius: 42,
				backgroundColor: tokens.colors.button,
				boxShadow: "inset 0 0 0 4px #ffffff",
				color: tokens.colors.adjust,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.selection.buttonFontSize,
				fontWeight: 800,
				transition: "transform 100ms linear",
				overflow: "hidden",
				"&:active": { transform: "scale(0.9)" },
				"&::before": {
					content: '""',
					display: "block",
					position: "absolute",
					zIndex: 0,
					inset: 8,
					border: 0,
					borderImageSource: "none",
					borderRadius: 34,
					backgroundImage: `${rhythmGameStaminaSiscaShineImage}, ${rhythmGameStaminaSiscaDotImage}`,
					backgroundPosition:
						"calc(50% + 3.3px) -16.7px, calc(100% + 38px) calc(100% + 32.2px)",
					backgroundRepeat: "no-repeat",
					backgroundSize:
						"184.65139770507812px 54.887001037597656px, 157.61509704589844px 157.61509704589844px",
					filter: "none",
					opacity: 0.2980392277240753,
					overflow: "hidden",
					transition: "none",
				},
				"&.MuiButtonGroup-firstButton": {
					left: tokens.selection.buttonLeft[0],
					top: tokens.selection.buttonTop[0],
					width: tokens.selection.buttonWidth[0],
					"&::after": {
						content: '""',
						position: "absolute",
						zIndex: 1,
						left: `calc(50% - 1.7999999523162842px)`,
						top: "50%",
						width: tokens.selection.iconSize,
						height: tokens.selection.iconSize,
						background: `${rhythmGameConsumePointMinImage} center / 100% 100% no-repeat`,
						transform: "translate(-50%, -50%)",
					},
				},
				"&:nth-of-type(2)": {
					left: tokens.selection.buttonLeft[1],
					top: tokens.selection.buttonTop[1],
					width: tokens.selection.buttonWidth[1],
				},
				"&:nth-of-type(3)": {
					left: tokens.selection.buttonLeft[2],
					top: tokens.selection.buttonTop[1],
					width: tokens.selection.buttonWidth[1],
				},
				"&.MuiButtonGroup-lastButton": {
					left: tokens.selection.buttonLeft[3],
					top: tokens.selection.buttonTop[0],
					width: tokens.selection.buttonWidth[0],
					"&::after": {
						content: '""',
						position: "absolute",
						zIndex: 1,
						left: `calc(50% + 1.7999999523162842px)`,
						top: "50%",
						width: tokens.selection.iconSize,
						height: tokens.selection.iconSize,
						background: `${rhythmGameConsumePointMaxImage} center / 100% 100% no-repeat`,
						transform: "translate(-50%, -50%)",
					},
				},
				"&.Mui-disabled": {
					color: tokens.colors.adjust,
					backgroundColor: tokens.colors.button,
					boxShadow: "inset 0 0 0 4px #ffffff",
					filter: "brightness(0.6)",
				},
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: withinConsumePointContent({
				position: "absolute",
				left: tokens.reward.panelLeft,
				top: tokens.reward.panelTop,
				width: tokens.reward.panelWidth,
				height: tokens.reward.panelHeight,
				borderRadius: tokens.reward.panelRadius,
				background: tokens.colors.positive,
				"& > .MuiTypography-root": {
					position: "absolute",
					top: 0,
					height: "100%",
					fontSize: tokens.reward.fontSize,
					lineHeight: `${tokens.reward.panelHeight}px`,
					whiteSpace: "nowrap",
				},
				"& > .MuiTypography-root:first-of-type": {
					left: tokens.reward.labelLeft,
					width: tokens.reward.labelWidth,
					letterSpacing: -4.49,
					textAlign: "left",
				},
				"& > .MuiTypography-root:last-of-type": {
					left: tokens.reward.valueLeft,
					width: tokens.reward.valueWidth,
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinConsumePointDialog({
				position: "absolute",
				left: 0,
				top: tokens.actions.containerTop,
				width: "100%",
				height: tokens.actions.containerHeight,
				padding: 0,
				transform: "none",
				"& > .MuiButton-root": {
					position: "absolute",
					left: tokens.actions.buttonLeft,
					top: tokens.actions.buttonTop - tokens.actions.containerTop,
					width: tokens.actions.buttonWidth,
					minWidth: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					border: 0,
					borderRadius: 0,
					clipPath:
						'path("M13 0H269Q281 0 285 11L309 70Q313 88 296 88H37Q26 88 22 78L1 18Q-4 0 13 0Z")',
					background: tokens.colors.rim,
					color: tokens.colors.dark,
					paintOrder: "stroke fill",
					"&::before, &::after": {
						content: '""',
						display: "block",
						position: "absolute",
						inset: 0,
						zIndex: -1,
						border: 0,
						borderImage: "none",
						filter: "none",
					},
					"&::before": {
						clipPath:
							'path("M13 5H269Q278 5 281 13L304 71Q307 83 296 83H37Q30 83 27 76L6 17Q3 5 13 5Z")',
						background: tokens.colors.text,
					},
					"&::after": {
						clipPath:
							'path("M14 10H269Q274 10 276 15L299 72Q301 78 295 78H37Q33 78 31 74L11 16Q9 10 14 10Z")',
						background: `radial-gradient(ellipse 164px 54px at 154px -6px,#f3ebe6 99%,${tokens.colors.button} 101%)`,
					},
					boxShadow: "none",
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.actions.fontSize,
					fontWeight: 800,
					WebkitTextStroke: `${tokens.actions.textStrokeWidth}px #ffffff`,

					"&:active": { transform: "scale(0.9)" },
				},
			}),
		},
	},
};
