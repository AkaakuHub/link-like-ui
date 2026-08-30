import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameHintTokens } from "../rhythmGameHintTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";

const tokens = rhythmGameHintTokens;
const arrowUrl = new URL(
	"../../assets/rhythmGameHint/arrow.png",
	import.meta.url,
).href;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperWidthLg:not(.MuiDialog-paperFullWidth)";
const withinHintDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

export const rhythmGameHintOverrides: Components<Theme> = {
	MuiDialogContent: {
		styleOverrides: {
			root: withinHintDialog({
				position: "absolute",
				inset: 0,
				width: tokens.popup.width,
				height: tokens.popup.height,
				padding: 0,
				overflow: "visible",
				"& > .MuiCard-root": {
					position: "absolute",
					left: tokens.help.left,
					top: tokens.help.top,
					width: tokens.help.width,
					height: tokens.help.height,
					border: 0,
					borderRadius: 0,
					background: "#ffffff",
					boxShadow: "none",
					"&::before, &::after": { display: "none" },
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinHintDialog({
				position: "absolute",
				top: tokens.arrow.top,
				width: tokens.arrow.width,
				height: tokens.arrow.height,
				padding: 0,
				borderRadius: 0,
				color: tokens.arrow.activeColor,
				"&::before": {
					content: '""',
					position: "absolute",
					inset: 0,
					background: "currentColor",
					maskImage: `url("${arrowUrl}")`,
					maskPosition: "center",
					maskRepeat: "no-repeat",
					maskSize: "100% 100%",
				},
				"&[aria-label='前へ']": {
					left: tokens.arrow.backLeft,
					transform: "rotate(180deg)",
				},
				"&[aria-label='次へ']": { left: tokens.arrow.nextLeft },
				"&.Mui-disabled": { color: tokens.arrow.inactiveColor },
			}),
		},
	},
	MuiMobileStepper: {
		styleOverrides: {
			root: withinHintDialog({
				position: "absolute",
				left: tokens.indicator.left,
				top: tokens.indicator.top,
				width: tokens.indicator.width,
				height: tokens.indicator.height,
				minHeight: tokens.indicator.height,
				padding: 0,
				background: "transparent",
				justifyContent: "center",
				"& .MuiMobileStepper-dots": { gap: tokens.indicator.spacing },
				"& .MuiMobileStepper-dot": {
					width: tokens.indicator.dotSize,
					height: tokens.indicator.dotSize,
					margin: 0,
					background: tokens.indicator.inactiveColor,
				},
				"& .MuiMobileStepper-dotActive": {
					background: tokens.indicator.activeColor,
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinHintDialog({
				position: "absolute",
				inset: 0,
				width: tokens.popup.width,
				height: tokens.popup.height,
				padding: 0,
				pointerEvents: "none",
				"& > .MuiButton-root": {
					position: "absolute",
					left: tokens.close.left,
					top: tokens.close.top,
					width: tokens.close.width,
					minWidth: tokens.close.width,
					height: tokens.close.height,
					padding: 0,
					border: 0,
					borderRadius: 0,
					backgroundColor: "transparent",
					backgroundImage: rhythmGameOptionCancelButtonImage,
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					backgroundSize: "100% 100%",
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.close.fontSize,
					fontWeight: 700,
					lineHeight: 1,
					pointerEvents: "auto",
					textTransform: "none",
					"&::before, &::after": { display: "none" },
					"&:hover": { backgroundColor: "transparent" },
				},
			}),
		},
	},
};
