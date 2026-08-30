import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { rhythmGameReceiveItemTokens } from "../rhythmGameReceiveItemTokens";

const tokens = rhythmGameReceiveItemTokens;
const paperSelector = ".MuiDialog-paperFullScreen.MuiDialog-paperWidthLg";
const withinReceiveItemPopup = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const closeIconUrl = new URL(
	"../../assets/rhythmGameGrandPrixCardUsage/ui_sc2_popup_close.png",
	import.meta.url,
).href;

export const rhythmGameReceiveItemOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinReceiveItemPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: tokens.title.left,
				top: tokens.title.top,
				width: tokens.title.width,
				height: tokens.title.height,
				margin: 0,
				padding: 0,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.title.fontSize,
				fontWeight: 700,
				lineHeight: 1,
				textAlign: "center",
				textIndent: tokens.title.textOffsetX * 2,
				transform: "none",
				"&.MuiTypography-subtitle1": {
					display: "block",
					paddingTop: tokens.title.prizeTextTop,
					paddingRight:
						tokens.title.width -
						tokens.title.prizeTextLeft -
						tokens.title.prizeTextWidth,
					paddingLeft: tokens.title.prizeTextLeft,
					textAlign: "left",
					textIndent: 0,
				},
				"&::after": {
					content: '""',
					position: "absolute",
					left: 0,
					bottom: 0,
					width: tokens.title.width,
					height: tokens.title.lineHeight,
					background: tokens.title.lineColor,
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinReceiveItemPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.content.top,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: `${tokens.popup.width}px !important`,
				height: tokens.content.height,
				maxHeight: "none",
				margin: 0,
				padding: `0 0 ${tokens.grid.scrollVerticalPadding}px`,
				border: 0,
				borderImage: "none",
				background: "transparent",
				overflow: "hidden",
				"&::before, &::after": { display: "none" },
				"&.MuiDialogContent-dividers": {
					display: "block",
					padding: 0,
					overflowX: "hidden",
					overflowY: "auto",
					scrollbarColor: `${tokens.scrollbar.color} transparent`,
					scrollbarWidth: "thin",
					"&::-webkit-scrollbar": { width: tokens.scrollbar.width },
					"&::-webkit-scrollbar-thumb": {
						borderRadius: tokens.scrollbar.borderRadius,
						background: tokens.scrollbar.color,
					},
				},
			}),
		},
	},
	MuiImageList: {
		styleOverrides: {
			root: {
				[`${paperSelector} &`]: {
					boxSizing: "border-box",
					gridTemplateColumns: `repeat(${tokens.grid.columns}, ${tokens.grid.cellSize}px) !important`,
					columnGap: `${tokens.grid.columnGap}px !important`,
					rowGap: `${tokens.grid.normalRowGap}px !important`,
					width:
						tokens.grid.columns * tokens.grid.cellSize +
						(tokens.grid.columns - 1) * tokens.grid.columnGap,
					height: tokens.grid.cellSize,
					margin: 0,
					padding: 0,
					overflow: "visible",
				},
				[`${paperSelector} .MuiDialogContent-dividers &`]: {
					rowGap: `${tokens.grid.scrollRowGap}px !important`,
					width: tokens.popup.width,
					height: "max-content",
					minHeight:
						tokens.grid.scrollVerticalPadding * 2 +
						tokens.grid.cellSize * 2 +
						tokens.grid.scrollRowGap,
					padding: `${tokens.grid.scrollVerticalPadding}px ${tokens.grid.scrollHorizontalPadding}px`,
					overflow: "visible",
				},
			},
		},
	},
	MuiImageListItem: {
		styleOverrides: {
			root: withinReceiveItemPopup({
				width: tokens.grid.cellSize,
				height: `${tokens.grid.cellSize}px !important`,
				overflow: "visible",
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinReceiveItemPopup({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.footer.top,
				display: "block",
				width: tokens.popup.width,
				height: tokens.footer.height,
				margin: 0,
				padding: 0,
				transform: "none",
				"& > .MuiButton-root": {
					position: "absolute",
					left: tokens.button.left,
					top: tokens.button.top,
					width: tokens.button.width,
					minWidth: tokens.button.width,
					height: tokens.button.height,
					margin: 0,
					padding: 0,
					border: 0,
					borderRadius: 0,
					background: `transparent ${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.button.fontSize,
					fontWeight: 700,
					lineHeight: 1,
					textTransform: "none",
					"&::before, &::after": { display: "none" },
					"&:hover": { backgroundColor: "transparent" },
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinReceiveItemPopup({
				position: "absolute",
				zIndex: 1,
				left: tokens.close.left,
				top: tokens.close.top,
				width: tokens.close.size,
				height: tokens.close.size,
				padding: 0,
				borderRadius: 0,
				background: `url("${closeIconUrl}") center / 100% 100% no-repeat`,
				"&::before, &::after": { display: "none" },
			}),
		},
	},
};
