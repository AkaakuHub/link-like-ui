import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import {
	rhythmGameStaminaSiscaDotImage,
	rhythmGameStaminaSiscaMaxImage,
	rhythmGameStaminaSiscaMinImage,
	rhythmGameStaminaSiscaMinusImage,
	rhythmGameStaminaSiscaPlusImage,
	rhythmGameStaminaSiscaShineImage,
	rhythmGameStaminaSiscaTriangleImage,
} from "../rhythmGameStaminaSiscaImages";
import { rhythmGameStaminaSiscaTokens } from "../rhythmGameStaminaSiscaTokens";

const tokens = rhythmGameStaminaSiscaTokens;
const staminaPaperSelectors = [
	".MuiDialog-scrollPaper .MuiDialog-paperFullWidth.MuiDialog-paperWidthSm",
	".MuiDialog-scrollBody .MuiDialog-paperFullWidth.MuiDialog-paperWidthSm",
	".MuiDialog-paperFullWidth.MuiDialog-paperWidthFalse",
] as const;
const descendantSelector = (suffix: string) =>
	staminaPaperSelectors.map((selector) => `${selector}${suffix} &`).join(", ");
const withinStaminaSiscaDialog = (style: CSSObject): CSSObject => ({
	[descendantSelector("")]: style,
});
const withinStaminaSiscaContent = (style: CSSObject): CSSObject => ({
	[descendantSelector(" .MuiDialogContent-root")]: style,
});
const withinStaminaSiscaActions = (style: CSSObject): CSSObject => ({
	[descendantSelector(" .MuiDialogActions-root")]: style,
});
const withinStaminaSiscaCounter = (style: CSSObject): CSSObject => ({
	[descendantSelector(" .MuiStack-root:has(> .MuiButton-root)")]: style,
});
const withinSiscaContent = (style: CSSObject): CSSObject => ({
	".MuiDialog-scrollPaper .MuiDialog-paperFullWidth.MuiDialog-paperWidthSm .MuiDialogContent-root &":
		style,
});
const withinDailyContent = (style: CSSObject): CSSObject => ({
	".MuiDialog-scrollBody .MuiDialog-paperFullWidth.MuiDialog-paperWidthSm .MuiDialogContent-root &":
		style,
});

export const rhythmGameStaminaSiscaOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinStaminaSiscaDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: tokens.title.left,
				top: tokens.body.top + tokens.title.top,
				width: tokens.title.width,
				height: tokens.title.height,
				margin: 0,
				padding: 0,
				borderBottom: `${tokens.title.lineHeight}px solid ${tokens.colors.accent}`,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.title.fontSize,
				fontWeight: 700,
				lineHeight: 1,
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: {
				...withinStaminaSiscaDialog({
					position: "absolute",
					top: tokens.header.closeTop,
					right: tokens.header.closeRight,
					width: tokens.header.closeSize,
					height: tokens.header.closeSize,
					padding: 0,
					background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
					borderRadius: 0,
				}),
				...withinSiscaContent({
					left: tokens.cost.infoLeft,
					top: tokens.cost.infoTop,
					right: "auto",
					width: tokens.cost.infoSize,
					height: tokens.cost.infoSize,
					borderRadius: "50%",
					background: "#958daa",
					boxShadow: "inset 0 0 0 3px #ffffff",
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: 26,
					fontWeight: 700,
				}),
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinStaminaSiscaDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.body.top,
				width: "100%",
				height: `calc(100% - ${887 - tokens.body.height}px)`,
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
			root: {
				...withinStaminaSiscaContent({
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontWeight: 700,
					lineHeight: 1,
					"&.MuiTypography-h6": {
						position: "absolute",
						left: tokens.question.left,
						top: tokens.question.top,
						width: tokens.question.width,
						height: tokens.question.height,
						fontSize: tokens.question.fontSize,
						textAlign: "center",
					},
					"&.MuiTypography-caption": {
						position: "absolute",
						left: tokens.cost.left,
						top: tokens.cost.top,
						width: tokens.cost.width,
						height: tokens.cost.height,
						fontSize: tokens.cost.fontSize,
					},
				}),
				...withinStaminaSiscaCounter({
					position: "absolute",
					left: tokens.count.valueLeft,
					top: tokens.count.valueTop,
					width: tokens.count.valueWidth,
					height: tokens.count.valueHeight,
					fontSize: tokens.count.valueFontSize,
					lineHeight: 1,
					textAlign: "center",
				}),
			},
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinStaminaSiscaContent({
				position: "absolute",
				left: tokens.count.labelLeft,
				top: tokens.count.labelTop,
				width: tokens.count.labelWidth,
				height: tokens.count.labelHeight,
				borderRadius: 100,
				background: tokens.colors.accent,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.count.labelFontSize,
				fontWeight: 700,
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: {
				...withinStaminaSiscaContent({
					"&:has(> .MuiButton-root)": {
						position: "absolute",
						inset: 0,
					},
				}),
				...withinSiscaContent({
					"&:has(> .MuiTypography-root):not(:has(> .MuiButton-root))": {
						position: "absolute",
						left: tokens.daily.left,
						top: tokens.daily.top,
						width: tokens.daily.valueLeft + tokens.daily.valueWidth,
						height: tokens.daily.height,
						"& > .MuiTypography-root": {
							position: "absolute",
							top: 0,
							height: tokens.daily.height,
							fontSize: tokens.daily.fontSize,
						},
						"& > .MuiTypography-root:first-of-type": {
							left: 0,
							width: tokens.daily.labelWidth,
						},
						"& > .MuiTypography-root:last-of-type": {
							left: tokens.daily.valueLeft,
							width: tokens.daily.valueWidth,
							textAlign: "center",
						},
					},
				}),
				...withinDailyContent({
					"&:has(> .MuiTypography-root):not(:has(> .MuiButton-root))": {
						position: "absolute",
						left: tokens.dailyRecovery.left,
						top: tokens.dailyRecovery.top,
						width:
							tokens.dailyRecovery.valueLeft + tokens.dailyRecovery.valueWidth,
						height: tokens.dailyRecovery.height,
						"& > .MuiTypography-root": {
							position: "absolute",
							top: 0,
							height: tokens.dailyRecovery.height,
							fontSize: tokens.dailyRecovery.fontSize,
						},
						"& > .MuiTypography-root:first-of-type": {
							left: 0,
							width: tokens.dailyRecovery.labelWidth,
						},
						"& > .MuiTypography-root:last-of-type": {
							left: tokens.dailyRecovery.valueLeft,
							width: tokens.dailyRecovery.valueWidth,
							textAlign: "center",
						},
					},
				}),
			},
		},
	},
	MuiButton: {
		styleOverrides: {
			root: {
				...withinStaminaSiscaCounter({
					position: "absolute",
					top: tokens.count.buttonTop,
					width: tokens.count.buttonSize,
					minWidth: tokens.count.buttonSize,
					height: tokens.count.buttonSize,
					padding: 0,
					border: "4px solid #696365",
					borderRadius: "50%",
					backgroundColor: tokens.colors.smallButton,
					boxShadow: "inset 0 0 0 4px #ffffff",
					transition: "transform 100ms linear",
					"&:active": { transform: "scale(0.9)" },
					"&::before": {
						content: '""',
						display: "block",
						position: "absolute",
						zIndex: 0,
						left: 8,
						top: 8,
						width: 56,
						height: 56,
						border: 0,
						borderImageSource: "none",
						borderRadius: "50%",
						backgroundImage: `${rhythmGameStaminaSiscaShineImage}, ${rhythmGameStaminaSiscaDotImage}`,
						backgroundPosition:
							"center -3px, calc(100% + 3px) calc(100% + 25px)",
						backgroundRepeat: "no-repeat",
						backgroundSize:
							"113.78289794921875px 33.82160186767578px, 102.24539947509766px 102.24539947509766px",
						filter: "none",
						opacity: 1,
						overflow: "hidden",
						transition: "none",
					},
					"&::after": {
						content: '""',
						position: "absolute",
						zIndex: 1,
						left: "50%",
						top: "50%",
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
						transform: "translate(-50%, -50%)",
					},
					"&:nth-of-type(1)": {
						left: tokens.count.buttonLeft[0],
						"&::after": {
							width: 35,
							height: 35,
							backgroundImage: rhythmGameStaminaSiscaMinImage,
							backgroundSize: "35px 35px",
						},
					},
					"&:nth-of-type(2)": {
						left: tokens.count.buttonLeft[1],
						"&::after": {
							width: 35,
							height: 13,
							backgroundImage: rhythmGameStaminaSiscaMinusImage,
							backgroundSize: "35px 13px",
						},
					},
					"&:nth-of-type(3)": {
						left: tokens.count.buttonLeft[2],
						"&::after": {
							width: 35,
							height: 35,
							backgroundImage: rhythmGameStaminaSiscaPlusImage,
							backgroundSize: "35px 35px",
						},
					},
					"&:nth-of-type(4)": {
						left: tokens.count.buttonLeft[3],
						"&::after": {
							width: 35,
							height: 35,
							backgroundImage: rhythmGameStaminaSiscaMaxImage,
							backgroundSize: "35px 35px",
						},
					},
				}),
				...withinStaminaSiscaActions({
					position: "absolute",
					top: tokens.actions.buttonTop,
					width: tokens.actions.buttonWidth,
					minWidth: tokens.actions.buttonWidth,
					height: tokens.actions.buttonHeight,
					padding: 0,
					border: 0,
					borderRadius: 0,
					background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
					color: "#ffffff",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.actions.okFontSize,
					fontWeight: 700,
					"&::before": { display: "none" },
					transition: "transform 100ms linear",
					"&:active": { transform: "scale(0.9)" },
					"&:nth-of-type(1)": {
						left: tokens.actions.buttonLeft[0],
						background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
						fontSize: tokens.actions.cancelFontSize,
					},
					"&:nth-of-type(2)": { left: tokens.actions.buttonLeft[1] },
				}),
			},
		},
	},
	MuiTable: {
		styleOverrides: {
			root: withinStaminaSiscaContent({
				position: "absolute",
				left: tokens.details.left,
				top: tokens.details.top,
				width: tokens.details.width,
				height: tokens.details.rowHeight * 3,
			}),
		},
	},
	MuiTableBody: {
		styleOverrides: {
			root: withinStaminaSiscaContent({
				display: "block",
				position: "relative",
				width: "100%",
				height: "100%",
			}),
		},
	},
	MuiTableRow: {
		styleOverrides: {
			root: withinStaminaSiscaContent({
				display: "block",
				position: "absolute",
				left: 0,
				width: "100%",
				height: tokens.details.rowHeight,
				"&:nth-of-type(1)": { top: 0 },
				"&:nth-of-type(2)": { top: tokens.details.rowHeight },
				"&:nth-of-type(3)": { top: tokens.details.rowHeight * 2 },
			}),
		},
	},
	MuiTableCell: {
		styleOverrides: {
			root: withinStaminaSiscaContent({
				boxSizing: "border-box",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				position: "absolute",
				top: 0,
				height: tokens.details.labelHeight,
				padding: 0,
				border: 0,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.details.labelFontSize,
				fontWeight: 700,
				lineHeight: 1,
				"&:nth-of-type(1)": {
					left: 0,
					width: tokens.details.labelWidth,
					borderRadius: 100,
					background: tokens.colors.accent,
				},
				"&:nth-of-type(2)": {
					left: tokens.details.valueLeft,
					width: 116,
					background: "transparent",
					color: tokens.colors.text,
					fontSize: tokens.details.valueFontSize,
					justifyContent: "flex-start",
				},
				"&:nth-of-type(3)": {
					left: tokens.details.afterLeft,
					width: 206.64979553222656,
					background: "transparent",
					color: tokens.colors.text,
					fontSize: tokens.details.valueFontSize,
					justifyContent: "flex-start",
					"&::before": {
						content: '""',
						position: "absolute",
						left: tokens.details.triangleLeft - tokens.details.afterLeft,
						top: tokens.details.triangleTop,
						width: tokens.details.triangleWidth,
						height: tokens.details.triangleHeight,
						background: `${rhythmGameStaminaSiscaTriangleImage} center / 100% 100% no-repeat`,
					},
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinStaminaSiscaDialog({
				position: "absolute",
				left: 0,
				top: `calc(100% - ${tokens.popup.height - tokens.actions.top}px)`,
				width: "100%",
				height: tokens.actions.height,
				padding: 0,
				transform: "none",
			}),
		},
	},
};
