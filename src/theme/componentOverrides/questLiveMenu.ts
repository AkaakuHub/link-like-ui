import type { Components, Theme } from "@mui/material/styles";
import { createQuestLiveGaugeMask } from "../questLiveGauge";
import { questLiveMenuTokens } from "../questLiveMenuTokens";
import { schoolIdolStageTokens } from "../schoolIdolStageTokens";
import { linkLikeTokens } from "../tokens";
import { createDialogPaperStyle } from "./dialogs";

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
			paper: ({ ownerState }) =>
				createDialogPaperStyle(ownerState.open, {
					borderWidth: questLiveMenuTokens.dialog.backgroundBorderWidth,
					image: questLiveMenuTokens.dialog.backgroundImage,
					slice: questLiveMenuTokens.dialog.backgroundSlice,
				}),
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
				color: linkLikeTokens.color.manualText,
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
					color: linkLikeTokens.color.manualText,
					fontSize: questLiveMenuTokens.tryCount.fontSize,
					fontFamily: schoolIdolStageTokens.button.fontFamily,
					fontWeight: schoolIdolStageTokens.button.fontWeight,
				},
			},
		},
	},
	MuiCard: {
		styleOverrides: {
			root: {
				position: "absolute",
				top: questLiveMenuTokens.heart.top,
				left: questLiveMenuTokens.heart.left,
				width: questLiveMenuTokens.heart.width,
				height: questLiveMenuTokens.heart.height,
				padding: 0,
				borderStyle: "solid",
				borderColor: "transparent",
				borderWidth: questLiveMenuTokens.heart.borderWidth,
				borderImageSource: questLiveMenuTokens.heart.backgroundImage,
				borderImageSlice: questLiveMenuTokens.heart.borderSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: 1,
				borderRadius: 0,
				background: "transparent",
				boxShadow: "none",
				"& > .MuiTypography-root": {
					position: "absolute",
					zIndex: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: linkLikeTokens.color.white,
					fontFamily: schoolIdolStageTokens.button.fontFamily,
					fontWeight: schoolIdolStageTokens.button.fontWeight,
				},
				"& > .MuiTypography-root:nth-of-type(1)": {
					top: questLiveMenuTokens.heart.current.top,
					left: questLiveMenuTokens.heart.current.left,
					width: questLiveMenuTokens.heart.current.width,
					height: questLiveMenuTokens.heart.current.height,
					fontSize: questLiveMenuTokens.heart.current.fontSize,
				},
				"& > .MuiTypography-root:nth-of-type(2)": {
					top: questLiveMenuTokens.heart.limit.top,
					left: questLiveMenuTokens.heart.limit.left,
					width: questLiveMenuTokens.heart.limit.width,
					height: questLiveMenuTokens.heart.limit.height,
					fontSize: questLiveMenuTokens.heart.limit.fontSize,
				},
				"& > .MuiTypography-root:nth-of-type(3)": {
					top: questLiveMenuTokens.heart.bonus.top,
					left: questLiveMenuTokens.heart.bonus.left,
					width: questLiveMenuTokens.heart.bonus.width,
					height: questLiveMenuTokens.heart.bonus.height,
					fontSize: questLiveMenuTokens.heart.bonus.fontSize,
				},
			},
		},
	},
	MuiList: {
		defaultProps: {
			disablePadding: true,
		},
		styleOverrides: {
			root: {
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				padding: 0,
			},
		},
	},
	MuiListItem: {
		defaultProps: {
			disableGutters: true,
			disablePadding: true,
		},
		styleOverrides: {
			root: {
				position: "absolute",
				padding: 0,
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
				backgroundSize: "100% 100%",
				"&::after": {
					content: '""',
					position: "absolute",
					zIndex: 2,
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					backgroundSize: "100% 100%",
				},
				"& > .MuiTypography-root": {
					position: "absolute",
					zIndex: 3,
					left: 0,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: "100%",
					color: linkLikeTokens.color.white,
					fontFamily: schoolIdolStageTokens.button.fontFamily,
					fontWeight: schoolIdolStageTokens.button.fontWeight,
				},
				"&:nth-of-type(1)": {
					top: questLiveMenuTokens.gauges.mental.top,
					left: questLiveMenuTokens.gauges.mental.left,
					width: questLiveMenuTokens.gauges.mental.width,
					height: questLiveMenuTokens.gauges.mental.height,
					backgroundImage: questLiveMenuTokens.gauges.mental.baseImage,
					"&::after": {
						top: questLiveMenuTokens.gauges.mental.centerTop,
						left: questLiveMenuTokens.gauges.mental.centerLeft,
						width: questLiveMenuTokens.gauges.mental.centerSize,
						height: questLiveMenuTokens.gauges.mental.centerSize,
						backgroundImage: questLiveMenuTokens.gauges.mental.centerImage,
					},
					"& .MuiCircularProgress-root::before": {
						top: questLiveMenuTokens.gauges.mental.fillTop,
						left: questLiveMenuTokens.gauges.mental.fillLeft,
						backgroundImage: questLiveMenuTokens.gauges.mental.fillImage,
					},
					"& > .MuiTypography-root:nth-of-type(1)": {
						top: questLiveMenuTokens.gauges.mental.valueTop,
						height: questLiveMenuTokens.gauges.mental.valueHeight,
						fontSize: questLiveMenuTokens.gauges.mental.valueFontSize,
					},
					"& > .MuiTypography-root:nth-of-type(2)": {
						top: questLiveMenuTokens.gauges.mental.maxTop,
						height: questLiveMenuTokens.gauges.mental.maxHeight,
						fontSize: questLiveMenuTokens.gauges.mental.maxFontSize,
					},
				},
				"&:nth-of-type(2)": {
					top: questLiveMenuTokens.gauges.voltage.top,
					left: questLiveMenuTokens.gauges.voltage.left,
					width: questLiveMenuTokens.gauges.voltage.width,
					height: questLiveMenuTokens.gauges.voltage.height,
					backgroundImage: questLiveMenuTokens.gauges.voltage.baseImage,
					"&::after": {
						top: questLiveMenuTokens.gauges.voltage.centerTop,
						left: questLiveMenuTokens.gauges.voltage.centerLeft,
						width: questLiveMenuTokens.gauges.voltage.centerSize,
						height: questLiveMenuTokens.gauges.voltage.centerSize,
						backgroundImage: questLiveMenuTokens.gauges.voltage.centerImage,
					},
					"& .MuiCircularProgress-root::before": {
						top: questLiveMenuTokens.gauges.voltage.fillTop,
						left: questLiveMenuTokens.gauges.voltage.fillLeft,
						backgroundImage: questLiveMenuTokens.gauges.voltage.fillImage,
					},
					"& > .MuiTypography-root": {
						top: questLiveMenuTokens.gauges.voltage.valueTop,
						height: questLiveMenuTokens.gauges.voltage.valueHeight,
						fontSize: questLiveMenuTokens.gauges.voltage.valueFontSize,
					},
				},
				"&:nth-of-type(3)": {
					top: questLiveMenuTokens.gauges.ap.top,
					left: questLiveMenuTokens.gauges.ap.left,
					width: questLiveMenuTokens.gauges.ap.width,
					height: questLiveMenuTokens.gauges.ap.height,
					backgroundImage: questLiveMenuTokens.gauges.ap.baseImage,
					"&::after": {
						top: questLiveMenuTokens.gauges.ap.centerTop,
						left: questLiveMenuTokens.gauges.ap.centerLeft,
						width: questLiveMenuTokens.gauges.ap.centerSize,
						height: questLiveMenuTokens.gauges.ap.centerSize,
						backgroundImage: questLiveMenuTokens.gauges.ap.centerImage,
					},
					"& .MuiCircularProgress-root::before": {
						top: questLiveMenuTokens.gauges.ap.fillTop,
						left: questLiveMenuTokens.gauges.ap.fillLeft,
					},
					"& .MuiCircularProgress-root:nth-of-type(1)::before": {
						backgroundImage: questLiveMenuTokens.gauges.ap.fillImage,
					},
					"& .MuiCircularProgress-root:nth-of-type(2)::before": {
						backgroundImage: questLiveMenuTokens.gauges.ap.secondFillImage,
					},
					"& > .MuiTypography-root": {
						top: questLiveMenuTokens.gauges.ap.valueTop,
						height: questLiveMenuTokens.gauges.ap.valueHeight,
						fontSize: questLiveMenuTokens.gauges.ap.valueFontSize,
					},
				},
			},
		},
	},
	MuiCircularProgress: {
		defaultProps: {
			size: "100%",
			variant: "determinate",
		},
		styleOverrides: {
			root: ({ ownerState }) => {
				const min = ownerState.min ?? 0;
				const mask = createQuestLiveGaugeMask(
					ownerState.value ?? min,
					min,
					ownerState.max ?? 100,
				);
				return {
					position: "absolute",
					zIndex: 1,
					inset: 0,
					"& > svg": {
						display: "none",
					},
					"&::before": {
						content: '""',
						position: "absolute",
						width: questLiveMenuTokens.gauges.fillSize,
						height: questLiveMenuTokens.gauges.fillSize,
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
						backgroundSize: "100% 100%",
						maskImage: mask,
						WebkitMaskImage: mask,
					},
				};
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
