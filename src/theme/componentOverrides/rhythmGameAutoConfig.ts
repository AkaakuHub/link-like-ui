import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	rhythmGameAutoConfigCheckImage,
	rhythmGameAutoConfigCloseImage,
	rhythmGameAutoConfigSectionImage,
} from "../rhythmGameAutoConfigImages";
import { rhythmGameAutoConfigTokens } from "../rhythmGameAutoConfigTokens";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";

const tokens = rhythmGameAutoConfigTokens;
const withinAutoConfigDialog = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperFullScreen &": style,
});
const withinAutoConfigButtonGroup = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperFullScreen .MuiButtonGroup-root &": style,
});
const withinAutoConfigCard = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperFullScreen .MuiCardContent-root > &": style,
});
const withinAutoConfigItemList = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperFullScreen .MuiList-root:not(.MuiList-dense) &": style,
});
const withinAutoConfigActions = (style: CSSObject): CSSObject => ({
	".MuiDialog-paperFullScreen .MuiDialogActions-root &": style,
});

export const rhythmGameAutoConfigOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: "50%",
				top: tokens.header.titleTop,
				width: tokens.header.titleWidth,
				height: tokens.header.titleHeight,
				margin: 0,
				padding: 0,
				transform: "translateX(-50%)",
				color: tokens.section.textColor,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.header.fontSize,
				fontWeight: 800,
				lineHeight: 1,
				"&::after": {
					content: '""',
					position: "absolute",
					left: `calc(50% - ${tokens.header.lineWidth / 2}px)`,
					top: tokens.header.lineTop - tokens.header.titleTop,
					width: tokens.header.lineWidth,
					height: tokens.header.lineHeight,
					background: tokens.section.lineColor,
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				top: tokens.header.closeTop,
				right: tokens.header.closeRight,
				width: tokens.header.closeSize,
				height: tokens.header.closeSize,
				padding: 0,
				background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
				borderRadius: 0,
				"&:hover": {
					background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
					filter: "brightness(0.96)",
				},
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.body.top,
				width: "100%",
				height: tokens.body.height,
				maxHeight: "none",
				margin: 0,
				padding: `${tokens.body.paddingTop}px ${tokens.body.paddingInline}px 0`,
				border: 0,
				background: "transparent",
				overflowX: "hidden",
				overflowY: "auto",
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				boxSizing: "border-box",
				position: "relative",
				width: tokens.content.width,
				margin: 0,
				padding: 0,
				"&.MuiList-dense": {
					height: tokens.content.terminateHeight,
				},
				"&:not(.MuiList-dense)": {
					height: tokens.section.height + 30 + tokens.item.rowHeight,
					marginTop: tokens.content.sectionGap,
				},
			}),
		},
	},
	MuiListSubheader: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				boxSizing: "border-box",
				display: "flex",
				alignItems: "center",
				position: "relative",
				height: tokens.section.height,
				padding: `0 0 0 ${tokens.section.iconWidth + tokens.section.iconGap}px`,
				borderBottom: `${tokens.section.lineHeight}px solid ${tokens.section.lineColor}`,
				background: "transparent",
				color: tokens.section.textColor,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.section.fontSize,
				fontWeight: 800,
				lineHeight: 1,
				letterSpacing: -4.199999809265137,
				"&::before": {
					content: '""',
					position: "absolute",
					left: 0,
					top: 0,
					width: tokens.section.iconWidth,
					height: tokens.section.iconHeight,
					background: `${rhythmGameAutoConfigSectionImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiFormGroup: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				left: tokens.radio.inset,
				right: tokens.radio.inset,
				top: tokens.radio.top,
				gap: tokens.radio.rowGap,
			}),
		},
	},
	MuiFormControlLabel: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				height: tokens.radio.size,
				margin: 0,
				gap: tokens.radio.labelGap,
				"& .MuiFormControlLabel-label": {
					color: tokens.section.textColor,
				},
			}),
			label: withinAutoConfigDialog({
				color: tokens.section.textColor,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.radio.fontSize,
				fontWeight: 700,
				lineHeight: 1,
			}),
		},
	},
	MuiRadio: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "relative",
				width: tokens.radio.size,
				height: tokens.radio.size,
				padding: 0,
				color: tokens.section.lineColor,
				"& svg": { display: "none" },
				"&::before": {
					content: '""',
					position: "absolute",
					inset: 0,
					boxSizing: "border-box",
					border: `${tokens.radio.outlineWidth}px solid ${tokens.section.lineColor}`,
					borderRadius: "50%",
				},
				"&::after": {
					content: '""',
					position: "absolute",
					left: "50%",
					top: "50%",
					width: tokens.radio.circleSize,
					height: tokens.radio.circleSize,
					transform: "translate(-50%, -50%)",
					borderRadius: "50%",
					background: "transparent",
				},
				"&.Mui-checked::after": {
					background: tokens.radio.activeColor,
				},
			}),
		},
	},
	MuiButtonGroup: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				left: tokens.stepper.left,
				top: tokens.stepper.top,
				width: tokens.stepper.width,
				height: tokens.stepper.height,
			}),
			grouped: withinAutoConfigDialog({
				position: "absolute",
				top: tokens.stepper.buttonTop,
				width: tokens.stepper.buttonWidth,
				minWidth: tokens.stepper.buttonWidth,
				height: tokens.stepper.buttonHeight,
				padding: 3,
				border: 0,
				borderRadius: 35,
				background: "rgba(155, 145, 174, 0.6)",
				boxShadow: "inset 0 0 0 3px #ffffff",
				color: "#ffffff",
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.stepper.fontSize,
				fontWeight: 800,
				"&::before": { display: "none" },
				"&:nth-of-type(1)": { left: tokens.stepper.buttonLeft[0] },
				"&:nth-of-type(2)": { left: tokens.stepper.buttonLeft[1] },
				"&:nth-of-type(3)": { left: tokens.stepper.buttonLeft[2] },
				"&:nth-of-type(4)": { left: tokens.stepper.buttonLeft[3] },
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: {
				...withinAutoConfigButtonGroup({
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					position: "absolute",
					left: tokens.stepper.valueLeft,
					top: 0,
					width: tokens.stepper.valueWidth,
					height: tokens.stepper.valueHeight,
					borderRadius: 40,
					background: tokens.section.lineColor,
					color: "#ffffff",
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.stepper.valueFontSize,
					fontWeight: 800,
				}),
				...withinAutoConfigCard({
					position: "absolute",
					left: tokens.item.valueLeft,
					width: 264,
					color: tokens.section.textColor,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.item.nameFontSize,
					fontWeight: 700,
					lineHeight: 1,
					"&.MuiTypography-body1": { top: tokens.item.firstValueTop },
					"&.MuiTypography-body2": { top: tokens.item.secondValueTop },
				}),
			},
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinAutoConfigItemList({
				boxSizing: "border-box",
				display: "flex",
				alignItems: "center",
				position: "absolute",
				left: "50%",
				top: 90,
				width: tokens.item.rowWidth,
				height: tokens.item.rowHeight,
				padding: 0,
				gap: 20,
				transform: `translateX(calc(-50% + ${tokens.item.rowCenterOffset}px))`,
				background: "transparent",
			}),
		},
	},
	MuiCheckbox: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				width: tokens.item.checkboxSize,
				height: tokens.item.checkboxSize,
				padding: 0,
				borderRadius: tokens.item.checkboxRadius,
				background: "#ffffff",
				boxShadow: `inset 0 0 0 4px ${tokens.section.lineColor}`,
				"& svg": { display: "none" },
				"&.Mui-checked::after": {
					content: '""',
					width: 31,
					height: 22,
					background: `${rhythmGameAutoConfigCheckImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiCard: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				boxSizing: "border-box",
				width: tokens.item.cardWidth,
				height: tokens.item.cardHeight,
				padding: tokens.item.cardInset,
				borderRadius: tokens.item.cardRadius,
				background: tokens.section.lineColor,
				boxShadow: "none",
			}),
		},
	},
	MuiCardContent: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				boxSizing: "border-box",
				position: "relative",
				width: "100%",
				height: "100%",
				padding: 0,
				borderRadius: 10,
				background: "#ffffff",
				"&:last-child": { paddingBottom: 0 },
			}),
		},
	},
	MuiBadge: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				left: tokens.item.avatarLeft,
				top: tokens.item.avatarTop,
			}),
			badge: withinAutoConfigDialog({
				minWidth: 63.599998474121094,
				height: 26,
				padding: "0 8px",
				borderRadius: 16,
				background: tokens.section.textColor,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: 20,
				fontWeight: 700,
				transform: "translate(0, 50%)",
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				width: tokens.item.avatarSize,
				height: tokens.item.avatarSize,
				borderRadius: 0,
				background: "#ececef",
			}),
		},
	},
	MuiListItemText: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				left: tokens.item.nameLeft,
				top: tokens.item.nameTop,
				width: tokens.item.lineWidth,
				margin: 0,
				paddingBottom: 10,
				borderBottom: `3px solid ${tokens.item.lineColor}`,
			}),
			primary: withinAutoConfigDialog({
				color: tokens.section.textColor,
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.item.nameFontSize,
				fontWeight: 700,
				lineHeight: 1,
				textAlign: "left",
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				left: tokens.item.labelLeft,
				width: tokens.item.labelWidth,
				height: tokens.item.labelHeight,
				borderRadius: 100,
				background: tokens.section.lineColor,
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.item.labelFontSize,
				fontWeight: 700,
				"&.MuiChip-colorPrimary": { top: tokens.item.firstLabelTop },
				"&.MuiChip-colorSecondary": { top: tokens.item.secondLabelTop },
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinAutoConfigDialog({
				position: "absolute",
				left: 0,
				bottom: tokens.actions.bottom,
				width: "100%",
				height: tokens.actions.height,
				transform: "none",
				padding: 0,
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
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinAutoConfigActions({
				width: tokens.actions.buttonWidth,
				minWidth: tokens.actions.buttonWidth,
				height: tokens.actions.buttonHeight,
				padding: 5,
				border: 0,
				borderRadius: 0,
				background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
				boxShadow: "none",
				color: "#ffffff",
				fontFamily: '"Rodin Pro B", sans-serif',
				fontSize: tokens.actions.fontSize,
				fontWeight: 700,
				"&::before": { display: "none" },
				"&.MuiButton-colorInherit": {
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
};
