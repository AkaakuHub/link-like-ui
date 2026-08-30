import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import { rhythmGameTextPopupTokens } from "../rhythmGameTextPopupTokens";

const tokens = rhythmGameTextPopupTokens;
const closeIconUrl = new URL(
	"../../assets/rhythmGameGrandPrixCardUsage/ui_sc2_popup_close.png",
	import.meta.url,
).href;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperWidthSm:not(.MuiDialog-paperFullWidth)";
const withinTextPopup = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinTitledTextPopup = (style: CSSObject): CSSObject => ({
	[`${paperSelector}:has(> .MuiDialogTitle-root) &`]: style,
});

export const rhythmGameTextPopupOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: {
				...withinTextPopup({
					boxSizing: "border-box",
					position: "relative",
					flex: `0 0 ${tokens.title.height}px`,
					width: tokens.popup.width,
					height: tokens.title.height,
					margin: 0,
					padding: 0,
					color: "#ffffff",
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.title.fontSize,
					fontWeight: 800,
					lineHeight: 1,
					textAlign: "center",
					"&::after": {
						content: '""',
						position: "absolute",
						left: tokens.title.lineLeft,
						top: tokens.title.lineTop,
						width: tokens.title.lineWidth,
						height: tokens.title.lineHeight,
						background: "#9b91ae",
					},
				}),
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				...withinTextPopup({
					boxSizing: "border-box",
					display: "flex",
					alignItems: "flex-start",
					justifyContent: "center",
					flex: "1 0 auto",
					width: `${tokens.popup.width}px !important`,
					minHeight: tokens.layout.bodyMinimumHeight,
					margin: 0,
					padding: 0,
					border: 0,
					borderImage: "none",
					maxHeight: "none",
					background: "transparent",
					overflow: "visible",
					"& > .MuiTypography-root": {
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						flex: `0 0 ${tokens.text.minimumHeight}px`,
						width: tokens.popup.width,
						height: tokens.text.minimumHeight,
						margin: 0,
						color: "#ffffff",
						fontFamily: '"Rodin Pro B", sans-serif',
						fontSize: tokens.text.fontSize,
						fontWeight: 700,
						lineHeight: 1,
						textAlign: "center",
					},
				}),
				...withinTitledTextPopup({
					minHeight: tokens.layout.bodyMinimumHeight - tokens.title.height,
				}),
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinTextPopup({
				boxSizing: "border-box",
				display: "flex",
				alignItems: "flex-start",
				justifyContent: "center",
				flex: `0 0 ${tokens.layout.footerHeight}px`,
				width: tokens.popup.width,
				height: tokens.layout.footerHeight,
				gap: tokens.button.gap,
				margin: 0,
				padding: 0,
				"& > .MuiButton-root": {
					width: tokens.button.width,
					minWidth: tokens.button.width,
					height: tokens.button.height,
					margin: "0 !important",
					padding: 0,
					border: 0,
					borderRadius: 0,
					backgroundColor: "transparent",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					backgroundSize: "100% 100%",
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.button.typeBFontSize,
					fontWeight: 700,
					lineHeight: 1,
					textTransform: "none",
					"&::before, &::after": { display: "none" },
					"&:hover": { backgroundColor: "transparent" },
				},
				"& > .MuiButton-colorPrimary": {
					backgroundImage: rhythmGameOptionOkButtonImage,
					fontSize: tokens.button.typeAFontSize,
				},
				"& > .MuiButton-colorSecondary": {
					backgroundImage: rhythmGameOptionCancelButtonImage,
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinTextPopup({
				position: "absolute",
				zIndex: 1,
				left: tokens.close.left,
				top: tokens.close.top,
				width: tokens.close.size,
				height: tokens.close.size,
				padding: 0,
				borderRadius: 0,
				backgroundImage: `url("${closeIconUrl}")`,
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
				backgroundSize: "100% 100%",
				"&::before, &::after": { display: "none" },
			}),
		},
	},
};
