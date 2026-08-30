import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import { rhythmGamePauseTokens } from "../rhythmGamePauseTokens";

const tokens = rhythmGamePauseTokens;
const withinRhythmPauseDialog = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperWidthXs &": style,
});
const withinAutoPauseDialog = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperWidthXs.MuiDialog-paperScrollBody &": style,
});
const withinPauseSelectDialog = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperWidthXs:has(.MuiDialogActions-root > .MuiButton-root:nth-of-type(3)) &":
		style,
});

export const rhythmGamePauseOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: {
				...withinRhythmPauseDialog({
					boxSizing: "border-box",
					position: "absolute",
					left: "50%",
					top: tokens.select.titleTop,
					width: tokens.title.width,
					height: tokens.title.height,
					margin: 0,
					padding: 0,
					transform: "translateX(-50%)",
					color: "#ffffff",
					fontSize: tokens.title.fontSize,
					lineHeight: 1,
					"&::after": {
						content: '""',
						position: "absolute",
						left: "50%",
						top: tokens.select.lineTop - tokens.select.titleTop,
						width: tokens.line.width,
						height: tokens.line.height,
						transform: "translateX(-50%)",
						background: tokens.background.lineColor,
					},
				}),
				...withinAutoPauseDialog({
					top: tokens.autoConfirmation.titleTop,
					"&::after": {
						top:
							tokens.autoConfirmation.lineTop -
							tokens.autoConfirmation.titleTop,
					},
				}),
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				...withinRhythmPauseDialog({
					boxSizing: "border-box",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					position: "absolute",
					left: "50%",
					top: tokens.backConfirmation.bodyTop,
					width: tokens.body.width,
					height: tokens.body.height,
					maxHeight: "none",
					margin: 0,
					padding: 0,
					transform: "translateX(-50%)",
					border: 0,
					background: "transparent",
					color: "#ffffff",
					fontSize: tokens.body.fontSize,
					lineHeight: 1.5,
					textAlign: "center",
					overflow: "visible",
				}),
				...withinAutoPauseDialog({
					top: tokens.autoConfirmation.bodyTop,
				}),
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: {
				...withinRhythmPauseDialog({
					position: "absolute",
					left: 0,
					bottom: tokens.actions.footerBottom,
					width: "100%",
					height: tokens.actions.footerHeight,
					transform: "none",
					padding: 0,
					background: "transparent",
					"& > .MuiButton-root": {
						position: "absolute",
						bottom: tokens.actions.buttonBottom,
					},
					"& > .MuiButton-root:nth-of-type(1)": {
						left: tokens.actions.buttonLeft[0],
					},
					"& > .MuiButton-root:nth-of-type(2)": {
						left: tokens.actions.buttonLeft[1],
					},
				}),
				...withinPauseSelectDialog({
					inset: 0,
					height: "100%",
					"& > .MuiButton-root": {
						top: tokens.select.buttonTop,
						bottom: "auto",
					},
					"& > .MuiButton-root:nth-of-type(1)": {
						left: tokens.select.buttonLeft[0],
					},
					"& > .MuiButton-root:nth-of-type(2)": {
						left: tokens.select.buttonLeft[1],
					},
					"& > .MuiButton-root:nth-of-type(3)": {
						left: tokens.select.buttonLeft[2],
					},
				}),
			},
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinRhythmPauseDialog({
				width: tokens.button.width,
				minWidth: tokens.button.width,
				height: tokens.button.height,
				padding: 5,
				border: 0,
				borderRadius: 0,
				background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
				boxShadow: "none",
				color: "#ffffff",
				fontSize: tokens.button.fontSize,
				lineHeight: 1,
				transform: "scale(1)",
				transition: `transform ${tokens.button.transitionDuration}s linear`,
				"&::before": {
					display: "none",
				},
				"& .MuiTouchRipple-root": {
					display: "none",
				},
				"&:hover, &.Mui-disabled": {
					background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
					boxShadow: "none",
					color: "#ffffff",
					opacity: 1,
				},
				"&:active": {
					transform: `scale(${tokens.button.pressedScale})`,
				},
				"&.MuiButton-colorInherit": {
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					"&:hover, &.Mui-disabled": {
						background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					},
				},
			}),
		},
	},
};
