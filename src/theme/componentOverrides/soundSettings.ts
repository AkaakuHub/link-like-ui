import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { soundSettingsTokens } from "../soundSettingsTokens";
import { linkLikeTokens } from "../tokens";
import { createDialogPaperStyle } from "./dialogs";

const withinSoundDialog = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperWidthSm &": style,
});

export const soundSettingsOverrides: Components<Theme> = {
	MuiDialog: {
		styleOverrides: {
			paper: ({ ownerState }) => ({
				...createDialogPaperStyle(ownerState.open),
				...(ownerState.maxWidth === "sm"
					? {
							width: soundSettingsTokens.dialog.width,
							height: soundSettingsTokens.dialog.height,
							maxWidth: "none",
							maxHeight: "none",
							paddingTop: 0,
							rowGap: 0,
							overflow: "visible",
						}
					: {}),
			}),
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: withinSoundDialog({
				position: "absolute",
				zIndex: 1,
				top: soundSettingsTokens.title.top,
				left: soundSettingsTokens.title.left,
				width: soundSettingsTokens.title.width,
				height: soundSettingsTokens.title.height,
				margin: 0,
				color: linkLikeTokens.color.manualText,
				fontSize: soundSettingsTokens.title.fontSize,
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinSoundDialog({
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
				"&::before": {
					content: '""',
					position: "absolute",
					top: soundSettingsTokens.view.top,
					left: soundSettingsTokens.view.left,
					width: soundSettingsTokens.view.width,
					height: soundSettingsTokens.view.height,
					backgroundColor: soundSettingsTokens.view.background,
				},
				"& > .MuiList-root": {
					position: "absolute",
					zIndex: 1,
					top: soundSettingsTokens.settings.top,
					left: soundSettingsTokens.settings.left,
					width: soundSettingsTokens.settings.width,
					height: soundSettingsTokens.settings.height,
				},
				"& > .MuiList-root.MuiList-dense": {
					top: soundSettingsTokens.master.top,
					left: soundSettingsTokens.master.left,
					width: soundSettingsTokens.master.width,
					height: soundSettingsTokens.master.height,
				},
				"& > .MuiTabs-root": {
					position: "absolute",
					zIndex: 1,
					top: soundSettingsTokens.tabs.top,
					left: soundSettingsTokens.tabs.left,
					width: soundSettingsTokens.tabs.width,
					height: soundSettingsTokens.tabs.height,
					"& .MuiTab-root, & .MuiTab-root.Mui-selected": {
						color: linkLikeTokens.color.manualText,
					},
					"& .MuiTab-root:nth-of-type(1).Mui-selected": {
						fontSize: soundSettingsTokens.tabs.systemSelectedFontSize,
					},
					"& .MuiTab-root:nth-of-type(4)": {
						fontSize: soundSettingsTokens.tabs.stationFontSize,
					},
					"& .MuiTab-root:nth-of-type(5)": {
						fontSize: soundSettingsTokens.tabs.withMeetsFontSize,
					},
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinSoundDialog({
				position: "relative",
				width: soundSettingsTokens.settings.rowWidth,
				height: soundSettingsTokens.settings.rowHeight,
				padding: 0,
				color: linkLikeTokens.color.manualText,
				"&.MuiListItem-dense": {
					width: soundSettingsTokens.master.width,
					height: soundSettingsTokens.master.height,
				},
				"& > .MuiCheckbox-root": {
					position: "absolute",
					top: "50%",
					left: soundSettingsTokens.row.muteLeft,
					width: soundSettingsTokens.row.muteRootWidth,
					height: soundSettingsTokens.row.muteRootHeight,
					padding: 0,
					background: `${soundSettingsTokens.row.muteOffImage} center / ${soundSettingsTokens.row.muteImageSize} ${soundSettingsTokens.row.muteImageSize} no-repeat`,
					transform: "translateY(-50%)",
					"&.Mui-checked": {
						backgroundImage: soundSettingsTokens.row.muteOnImage,
					},
					"& .MuiSvgIcon-root": {
						display: "none",
					},
				},
				"& > .MuiSlider-root": {
					position: "absolute",
					top: "50%",
					left: soundSettingsTokens.row.sliderLeft,
					width: soundSettingsTokens.row.sliderWidth,
					transform: "translateY(-50%)",
				},
				"& > .MuiTypography-root:last-child": {
					position: "absolute",
					top: "50%",
					left: soundSettingsTokens.row.valueLeft,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: soundSettingsTokens.row.valueWidth,
					height: soundSettingsTokens.row.valueHeight,
					transform: "translateY(-50%)",
					color: linkLikeTokens.color.manualText,
					fontFamily: '"Poppins", sans-serif',
					fontSize: soundSettingsTokens.row.valueFontSize,
					lineHeight: linkLikeTokens.typography.poppinsLineHeight,
				},
			}),
		},
	},
	MuiListItemText: {
		styleOverrides: {
			root: withinSoundDialog({
				position: "absolute",
				left: soundSettingsTokens.row.titleLeft,
				width: soundSettingsTokens.row.titleWidth,
				height: soundSettingsTokens.row.titleHeight,
				margin: 0,
			}),
			primary: withinSoundDialog({
				display: "flex",
				alignItems: "center",
				width: "100%",
				height: "100%",
				color: linkLikeTokens.color.manualText,
				fontSize: soundSettingsTokens.row.titleFontSize,
				fontWeight: 500,
				lineHeight: linkLikeTokens.typography.notoSansLineHeight,
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinSoundDialog({
				position: "absolute",
				zIndex: 1,
				left: soundSettingsTokens.footer.left,
				bottom: soundSettingsTokens.footer.bottom,
				width: soundSettingsTokens.footer.width,
				height: soundSettingsTokens.footer.height,
				padding: `0 0 ${soundSettingsTokens.footer.bottomPadding}`,
				transform: "none",
				alignItems: "center",
				justifyContent: "center",
				gap: soundSettingsTokens.footer.buttonGap,
			}),
		},
	},
};
