import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import {
	rhythmGameGrowSkillLevelArrowImage,
	rhythmGameGrowSkillLevelDotLineImage,
} from "../rhythmGameGrowSkillLevelImages";
import {
	rhythmGameGrowStyleLevelCoolImage,
	rhythmGameGrowStyleLevelMentalImage,
	rhythmGameGrowStyleLevelPureImage,
	rhythmGameGrowStyleLevelSmileImage,
} from "../rhythmGameGrowStyleLevelImages";
import { rhythmGameGrowStyleLevelTokens } from "../rhythmGameGrowStyleLevelTokens";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import {
	rhythmGameStaminaSiscaMaxImage,
	rhythmGameStaminaSiscaMinImage,
	rhythmGameStaminaSiscaMinusImage,
	rhythmGameStaminaSiscaPlusImage,
} from "../rhythmGameStaminaSiscaImages";
import { rhythmGameGrowStepButtonStyle } from "./rhythmGameGrowSkillLevel";

const tokens = rhythmGameGrowStyleLevelTokens;
const paperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperWidthXl:not(.MuiDialog-paperFullWidth)";
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root &`]: style,
});
const withinActions = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogActions-root &`]: style,
});
const withinDirectChildren = (parent: string, style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root ${parent} > &`]: style,
});

const footerButtonStyle: CSSObject = {
	position: "absolute",
	top: tokens.footer.buttonTop,
	width: tokens.footer.buttonWidth,
	minWidth: tokens.footer.buttonWidth,
	height: tokens.footer.buttonHeight,
	padding: 0,
	border: 0,
	borderRadius: 0,
	background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
	color: tokens.colors.text,
	fontFamily: '"Rodin Pro B", sans-serif',
	fontSize: tokens.footer.fontSize,
	fontWeight: 700,
	"&::before": { display: "none" },
	"&:nth-of-type(1)": {
		left: tokens.footer.buttonLeft[0],
		background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
	},
	"&:nth-of-type(2)": { left: tokens.footer.buttonLeft[1] },
	"&&.Mui-disabled": {
		color: tokens.colors.text,
		background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
	},
};

export const rhythmGameGrowStyleLevelOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.header.titleTop,
				width: "100%",
				height: tokens.header.titleHeight,
				margin: 0,
				padding: 0,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.header.titleFontSize,
				fontWeight: 800,
				lineHeight: 1,
				"&::after": {
					content: '""',
					position: "absolute",
					left: tokens.header.lineLeft,
					top: tokens.header.lineTop - tokens.header.titleTop,
					width: tokens.header.lineWidth,
					height: tokens.header.lineHeight,
					background: tokens.colors.accent,
				},
			}),
		},
	},
	MuiIconButton: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				top: tokens.header.closeTop,
				right: tokens.header.closeRight,
				width: tokens.header.closeSize,
				height: tokens.header.closeSize,
				padding: 0,
				borderRadius: 0,
				background: `${rhythmGameAutoConfigCloseImage} center / 100% 100% no-repeat`,
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.body.top,
				width: "100%",
				height: tokens.body.height,
				margin: 0,
				padding: 0,
				border: 0,
				background: "transparent",
				overflow: "hidden",
			}),
		},
	},
	MuiImageList: {
		styleOverrides: {
			root: withinContent({
				position: "absolute",
				left: tokens.parameter.left,
				top: tokens.parameter.top,
				display: "grid",
				gridTemplateColumns: `repeat(2, ${tokens.parameter.cellWidth}px)`,
				gridAutoRows: tokens.parameter.cellHeight,
				gap: `${tokens.parameter.rowGap}px ${tokens.parameter.columnGap}px !important`,
				width: tokens.parameter.cellWidth * 2 + tokens.parameter.columnGap,
				height: tokens.parameter.cellHeight * 2 + tokens.parameter.rowGap,
				margin: 0,
				padding: 0,
				overflow: "visible",
			}),
		},
	},
	MuiImageListItem: {
		styleOverrides: {
			root: withinContent({
				width: `${tokens.parameter.cellWidth}px !important`,
				height: `${tokens.parameter.cellHeight}px !important`,
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label^="スタイル能力値"]': {
					position: "relative",
					width: "100%",
					height: "100%",
					borderRadius: tokens.parameter.cellHeight / 2,
					background: tokens.colors.parameterBackground,
					'&[aria-label="スタイル能力値MENTAL"] > .MuiTypography-root:nth-of-type(2)':
						{
							width: tokens.parameter.mentalPreviousWidth,
						},
				},
				'&[aria-label="スタイルレベル指定"]': {
					position: "absolute",
					left: 0,
					top: tokens.stepper.top,
					width: "100%",
					height: tokens.stepper.height,
				},
				'&[aria-label="必要素材"]': {
					position: "absolute",
					left: 0,
					top: tokens.resource.top,
					width: "100%",
					height: tokens.resource.height,
				},
				'&[aria-label="スタイルPt.情報"]': {
					position: "absolute",
					right: tokens.resource.valueRight,
					top: tokens.resource.pointTop,
					display: "flex",
					alignItems: "center",
					justifyContent: "flex-end",
					width: "auto",
					height: tokens.resource.pointHeight,
				},
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinContent({
				borderRadius: 0,
				'&[aria-label^="スタイル属性icon"]': {
					position: "absolute",
					left: tokens.parameter.iconLeft,
					top: (tokens.parameter.cellHeight - tokens.parameter.iconSize) / 2,
					width: tokens.parameter.iconSize,
					height: tokens.parameter.iconSize,
				},
				'&[aria-label="スタイル属性iconスマイル"]': {
					background: `${rhythmGameGrowStyleLevelSmileImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="スタイル属性iconピュア"]': {
					background: `${rhythmGameGrowStyleLevelPureImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="スタイル属性iconクール"]': {
					background: `${rhythmGameGrowStyleLevelCoolImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="スタイル属性iconMENTAL"]': {
					background: `${rhythmGameGrowStyleLevelMentalImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="能力値変更後へ"]': {
					position: "absolute",
					right: tokens.parameter.arrowRight,
					top: (tokens.parameter.cellHeight - tokens.parameter.arrowHeight) / 2,
					width: tokens.parameter.arrowWidth,
					height: tokens.parameter.arrowHeight,
					background: `${rhythmGameGrowSkillLevelArrowImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="レベル変更後へ"]': {
					position: "absolute",
					left: tokens.stepper.arrowLeft,
					top: tokens.stepper.arrowTop,
					width: tokens.stepper.arrowWidth,
					height: tokens.stepper.arrowHeight,
					background: `${rhythmGameGrowSkillLevelArrowImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: ({ ownerState }) => ({
				...withinDirectChildren('[aria-label^="スタイル能力値"]', {
					position: "absolute",
					top: (tokens.parameter.cellHeight - tokens.parameter.textHeight) / 2,
					height: tokens.parameter.textHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.parameter.fontSize,
					fontWeight: 700,
					lineHeight: `${tokens.parameter.textHeight}px`,
					whiteSpace: "nowrap",
					"&:nth-of-type(1)": {
						left: tokens.parameter.labelLeft,
						width: tokens.parameter.labelWidth,
					},
					"&:nth-of-type(2)": {
						right: tokens.parameter.previousRight,
						width: tokens.parameter.previousWidth,
						textAlign: "right",
					},
					"&:nth-of-type(3)": {
						right: tokens.parameter.afterRight,
						width: tokens.parameter.afterWidth,
						textAlign: "right",
					},
				}),
				...withinDirectChildren('[aria-label="スタイルレベル指定"]', {
					position: "absolute",
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontWeight: 800,
					lineHeight: 1,
					"&:nth-of-type(1)": {
						left: tokens.stepper.levelLabelLeft,
						top: tokens.stepper.levelLabelTop,
						width: tokens.stepper.levelLabelWidth,
						height: tokens.stepper.levelLabelHeight,
						fontSize: tokens.stepper.levelLabelFontSize,
					},
					"&:nth-of-type(2), &:nth-of-type(3)": {
						top: tokens.stepper.valueTop,
						width: tokens.stepper.valueWidth,
						height: tokens.stepper.valueHeight,
						fontSize: tokens.stepper.valueFontSize,
						lineHeight: `${tokens.stepper.valueHeight}px`,
					},
					"&:nth-of-type(2)": { left: tokens.stepper.previousLeft },
					"&:nth-of-type(3)": { left: tokens.stepper.afterLeft },
				}),
				...withinDirectChildren('[aria-label="必要素材"]', {
					position: "absolute",
					left: tokens.resource.nameLeft,
					top: tokens.resource.pointTop,
					width: tokens.resource.nameWidth,
					height: tokens.resource.pointHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.resource.fontSize,
					fontWeight: 800,
					lineHeight: `${tokens.resource.pointHeight}px`,
				}),
				...withinDirectChildren('[aria-label="スタイルPt.情報"]', {
					position: "static",
					width: "auto",
					height: 50,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.resource.fontSize,
					fontWeight: 800,
					lineHeight: "50px",
					whiteSpace: "nowrap",
					"&:nth-of-type(2)": { width: 30, textAlign: "center" },
				}),
				...withinDialog(
					ownerState.color === "success"
						? { color: `${tokens.colors.largerNumber} !important` }
						: ownerState.color === "error"
							? { color: `${tokens.colors.shortage} !important` }
							: ownerState.color === "secondary"
								? { color: `${tokens.colors.normalNumber} !important` }
								: {},
				),
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="必要素材見出し"]': {
					position: "absolute",
					left: tokens.resource.labelLeft,
					top: 0,
					width: tokens.resource.labelWidth,
					height: tokens.resource.labelHeight,
					borderRadius: tokens.resource.labelHeight / 2,
					background: tokens.colors.accent,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.resource.labelFontSize,
					fontWeight: 800,
				},
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: {
				...withinDirectChildren('[aria-label="スタイルレベル指定"]', {
					...rhythmGameGrowStepButtonStyle,
					"&.Mui-disabled": { filter: "brightness(68.62745%)" },
					"&:nth-of-type(1)": {
						left: tokens.stepper.buttonLeft[0],
						"&::after": {
							width: 60,
							height: 60,
							backgroundImage: rhythmGameStaminaSiscaMinImage,
							backgroundSize: "60px 60px",
						},
					},
					"&:nth-of-type(2)": {
						left: tokens.stepper.buttonLeft[1],
						"&::after": {
							width: 44.79999923706055,
							height: 19.200000762939453,
							backgroundImage: rhythmGameStaminaSiscaMinusImage,
							backgroundSize: "44.79999923706055px 19.200000762939453px",
						},
					},
					"&:nth-of-type(3)": {
						left: tokens.stepper.buttonLeft[2],
						"&::after": {
							width: 44.79999923706055,
							height: 44.79999923706055,
							backgroundImage: rhythmGameStaminaSiscaPlusImage,
							backgroundSize: "44.79999923706055px 44.79999923706055px",
						},
					},
					"&:nth-of-type(4)": {
						left: tokens.stepper.buttonLeft[3],
						"&::after": {
							width: 60,
							height: 60,
							backgroundImage: rhythmGameStaminaSiscaMaxImage,
							backgroundSize: "60px 60px",
						},
					},
				}),
				...withinActions(footerButtonStyle),
				[`${paperSelector} .MuiDialogActions-root &.Mui-disabled::before`]: {
					content: '""',
					display: "block",
					boxSizing: "border-box",
					position: "absolute",
					zIndex: 1,
					inset: 0,
					width: "100%",
					minWidth: 0,
					height: "100%",
					minHeight: 0,
					border: 0,
					background: "rgba(0, 0, 0, 0.313726)",
					maskImage: rhythmGameOptionOkButtonImage,
					maskPosition: "center",
					maskRepeat: "no-repeat",
					maskSize: "100% 100%",
				},
				[`${paperSelector} .MuiDialogActions-root &.MuiButton-colorError.Mui-disabled::after`]:
					{
						content: '"素材が不足しています"',
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						position: "absolute",
						zIndex: 2,
						left: `calc(50% - ${tokens.footer.invalidWidth / 2}px)`,
						top: tokens.footer.invalidTop,
						width: tokens.footer.invalidWidth,
						height: tokens.footer.invalidHeight,
						background: tokens.colors.shortage,
						color: tokens.colors.text,
						fontSize: tokens.footer.invalidFontSize,
					},
			},
		},
	},
	MuiDivider: {
		styleOverrides: {
			root: withinContent({
				position: "absolute",
				left: `calc(50% - ${tokens.resource.dotLineWidth / 2}px)`,
				top: tokens.resource.dotLineTop,
				width: tokens.resource.dotLineWidth,
				height: tokens.resource.dotLineHeight,
				border: 0,
				background: `${rhythmGameGrowSkillLevelDotLineImage} left top / 572px 6px repeat-x`,
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				left: 0,
				top: tokens.footer.top,
				width: "100%",
				height: tokens.footer.height,
				padding: 0,
				transform: "none",
			}),
		},
	},
};
