import type { Components, Theme } from "@mui/material/styles";
import { questLiveMenuTokens } from "../questLiveMenuTokens";
import { schoolIdolStageTokens } from "../schoolIdolStageTokens";
import { linkLikeTokens } from "../tokens";

export const questLiveMenuOverrides = {
	MuiDialog: {
		defaultProps: {
			hideBackdrop: true,
			maxWidth: false,
			slotProps: {
				paper: {
					sx: {
						width: questLiveMenuTokens.dialog.width,
						height: questLiveMenuTokens.dialog.height,
						maxWidth: "none",
						maxHeight: "none",
						paddingTop: 0,
						rowGap: 0,
						overflow: "visible",
					},
				},
			},
		},
		styleOverrides: {
			paper: {
				"&::before": {
					borderWidth: questLiveMenuTokens.dialog.backgroundBorderWidth,
					borderImageSource: questLiveMenuTokens.dialog.backgroundImage,
					borderImageSlice: questLiveMenuTokens.dialog.backgroundSlice,
				},
			},
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: {
				position: "absolute",
				zIndex: 1,
				top: questLiveMenuTokens.title.top,
				left: questLiveMenuTokens.title.left,
				width: questLiveMenuTokens.title.width,
				height: questLiveMenuTokens.title.height,
				margin: 0,
				fontSize: questLiveMenuTokens.title.fontSize,
				fontFamily: schoolIdolStageTokens.button.fontFamily,
				fontWeight: schoolIdolStageTokens.button.fontWeight,
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				maxHeight: "none",
				margin: 0,
				border: 0,
				borderImageSource: "none",
				borderImageWidth: 0,
				overflow: "visible",
				"&::before, &::after": {
					content: '""',
					position: "absolute",
					left: questLiveMenuTokens.line.left,
					width: questLiveMenuTokens.line.width,
					height: questLiveMenuTokens.line.height,
					background: `${questLiveMenuTokens.line.image} center / 100% 100% no-repeat`,
				},
				"&::before": {
					top: questLiveMenuTokens.line.firstTop,
				},
				"&::after": {
					top: questLiveMenuTokens.line.secondTop,
				},
				"& > .MuiButtonGroup-root": {
					position: "absolute",
					top: questLiveMenuTokens.menuButtons.top,
					left: questLiveMenuTokens.menuButtons.left,
					display: "flex",
					width: questLiveMenuTokens.menuButtons.width,
					height: questLiveMenuTokens.menuButtons.height,
					gap: questLiveMenuTokens.menuButtons.gap,
					"& .MuiButtonGroup-grouped": {
						margin: 0,
						border: 0,
					},
				},
				"& > .MuiButton-root": {
					position: "absolute",
					top: questLiveMenuTokens.menuButtons.settingsTop,
					left: questLiveMenuTokens.menuButtons.settingsLeft,
				},
				"& > .MuiTypography-root": {
					position: "absolute",
					top: questLiveMenuTokens.tryCount.top,
					left: questLiveMenuTokens.tryCount.left,
					display: "flex",
					alignItems: "flex-start",
					justifyContent: "center",
					width: questLiveMenuTokens.tryCount.width,
					height: questLiveMenuTokens.tryCount.height,
					color: linkLikeTokens.color.white,
					fontSize: questLiveMenuTokens.tryCount.fontSize,
					fontFamily: schoolIdolStageTokens.button.fontFamily,
					fontWeight: schoolIdolStageTokens.button.fontWeight,
				},
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: {
				position: "absolute",
				top: questLiveMenuTokens.actions.top,
				left: questLiveMenuTokens.actions.left,
				display: "flex",
				flexDirection: "column",
				width: questLiveMenuTokens.actions.width,
				height: "auto",
				transform: "none",
				alignItems: "center",
				justifyContent: "flex-start",
				gap: questLiveMenuTokens.actions.gap,
				padding: 0,
			},
		},
	},
} satisfies Components<Theme>;
