import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import {
	rhythmGameGrowLimitBreakOnpuGrayImage,
	rhythmGameGrowLimitBreakOnpuImage,
} from "../rhythmGameGrowLimitBreakImages";
import { rhythmGameGrowLimitBreakTokens } from "../rhythmGameGrowLimitBreakTokens";
import {
	rhythmGameGrowSkillLevelArrowImage,
	rhythmGameGrowSkillLevelDotLineImage,
} from "../rhythmGameGrowSkillLevelImages";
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

const tokens = rhythmGameGrowLimitBreakTokens;
const paperSelector =
	".MuiDialog-scrollPaper .MuiDialog-paperWidthSm:not(.MuiDialog-paperFullWidth)";
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogContent-root &`]: style,
});
const withinActions = (style: CSSObject): CSSObject => ({
	[`${paperSelector} .MuiDialogActions-root &`]: style,
});
const withinContentDirectChildren = (
	parents: readonly string[],
	style: CSSObject,
): CSSObject => ({
	[parents
		.map((parent) => `${paperSelector} .MuiDialogContent-root ${parent} > &`)
		.join(", ")]: style,
});

export const rhythmGameGrowLimitBreakOverrides: Components<Theme> = {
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
	MuiStack: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="解放パラメータ"]': {
					position: "absolute",
					left: 0,
					top: tokens.parameter.top,
					width: "100%",
					height: tokens.parameter.rowHeight * 2 + tokens.parameter.rowGap,
					gap: tokens.parameter.rowGap,
				},
				'&[aria-label="センタースキルLv上限"], &[aria-label="スキルLv上限"]': {
					position: "relative",
					width: tokens.parameter.rowWidth,
					height: tokens.parameter.rowHeight,
					marginLeft: tokens.parameter.rowLeft,
				},
				'&[aria-label="解放段階指定"]': {
					position: "absolute",
					left: 0,
					top: tokens.stepper.top,
					width: "100%",
					height: tokens.stepper.height,
				},
				'&[aria-label="解放必要素材"]': {
					position: "absolute",
					left: 0,
					top: tokens.resource.top,
					width: "100%",
					height: tokens.resource.height,
				},
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: {
				...withinContentDirectChildren(
					[
						'[aria-label="センタースキルLv上限"]',
						'[aria-label="スキルLv上限"]',
					],
					{
						position: "absolute",
						left: 0,
						top: 0,
						width: tokens.parameter.labelWidth,
						height: tokens.parameter.rowHeight,
						borderRadius: 100,
						background: tokens.colors.accent,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro EB", sans-serif',
						fontSize: tokens.parameter.labelFontSize,
						fontWeight: 800,
					},
				),
				...withinContentDirectChildren(['[aria-label="解放必要素材"]'], {
					position: "absolute",
					left: tokens.resource.labelLeft,
					top: 0,
					width: tokens.resource.labelWidth,
					height: tokens.resource.labelHeight,
					borderRadius: 100,
					background: tokens.colors.accent,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.resource.labelFontSize,
					fontWeight: 800,
				}),
			},
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: {
				...withinContentDirectChildren(
					[
						'[aria-label="センタースキルLv上限"]',
						'[aria-label="スキルLv上限"]',
					],
					{
						position: "absolute",
						top: 6,
						width: tokens.parameter.valueWidth,
						height: tokens.parameter.valueHeight,
						margin: 0,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro EB", sans-serif',
						fontSize: tokens.parameter.valueFontSize,
						fontWeight: 800,
						lineHeight: 1,
						"&:first-of-type": { left: tokens.parameter.previousLeft },
						"&:last-of-type": {
							left: tokens.parameter.afterLeft,
						},
					},
				),
				...withinContentDirectChildren(['[aria-label="解放必要素材"]'], {
					position: "absolute",
					top: tokens.resource.pointTop,
					height: tokens.resource.pointHeight,
					margin: 0,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.resource.fontSize,
					fontWeight: 800,
					lineHeight: 1,
					"&:nth-of-type(1)": {
						left: tokens.resource.nameLeft,
						width: tokens.resource.nameWidth,
						color: tokens.colors.text,
					},
					"&:nth-of-type(2)": {
						left: tokens.resource.haveLeft,
						width: tokens.resource.haveWidth,
						textAlign: "right",
					},
					"&:nth-of-type(3)": {
						left: tokens.resource.slashLeft,
						width: tokens.resource.slashWidth,
						color: tokens.colors.text,
					},
					"&:nth-of-type(4)": {
						left: tokens.resource.costLeft,
						width: tokens.resource.costWidth,
						color: tokens.colors.text,
					},
				}),
			},
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: {
				...withinContent({
					borderRadius: 0,
					'&[aria-label="変更後へ"]': {
						position: "absolute",
						left: tokens.parameter.arrowLeft,
						top: tokens.parameter.arrowTop,
						width: tokens.parameter.arrowWidth,
						height: tokens.parameter.arrowHeight,
						background: `${rhythmGameGrowSkillLevelArrowImage} center / 100% 100% no-repeat`,
					},
					'&[aria-label^="解放段階"]': {
						width: tokens.stepper.iconWidth,
						height: tokens.stepper.iconHeight,
						background: `${rhythmGameGrowLimitBreakOnpuGrayImage} center / 100% 100% no-repeat`,
						"&.MuiAvatar-rounded": {
							background: `${rhythmGameGrowLimitBreakOnpuImage} center / 100% 100% no-repeat`,
						},
					},
					'&[aria-label="解放Pt.アイコン"]': {
						position: "absolute",
						left: tokens.resource.iconLeft,
						top: tokens.resource.iconTop,
						width: tokens.resource.iconWidth,
						height: tokens.resource.iconHeight,
						background: `${rhythmGameGrowLimitBreakOnpuImage} center / 100% 100% no-repeat`,
					},
				}),
				...withinActions({
					position: "absolute",
					left: "calc(50% - 50.8089485168457px)",
					top: 4.904299736022949,
					width: 101.6178970336914,
					height: 12.191399574279785,
					borderRadius: 0,
					background: tokens.colors.shortage,
				}),
			},
		},
	},
	MuiButton: {
		styleOverrides: {
			root: {
				...withinContentDirectChildren(['[aria-label="解放段階指定"]'], {
					...rhythmGameGrowStepButtonStyle,
					"&.Mui-disabled": { filter: "brightness(68.62745%)" },
					"&:nth-of-type(1)": {
						left: tokens.stepper.buttonLeft[0],
						"&::after": {
							width: 35,
							height: 35,
							backgroundImage: rhythmGameStaminaSiscaMinImage,
							backgroundSize: "35px 35px",
						},
					},
					"&:nth-of-type(2)": {
						left: tokens.stepper.buttonLeft[1],
						"&::after": {
							width: 35,
							height: 13,
							backgroundImage: rhythmGameStaminaSiscaMinusImage,
							backgroundSize: "35px 13px",
						},
					},
					"&:nth-of-type(3)": {
						left: tokens.stepper.buttonLeft[2],
						"&::after": {
							width: 35,
							height: 35,
							backgroundImage: rhythmGameStaminaSiscaPlusImage,
							backgroundSize: "35px 35px",
						},
					},
					"&:nth-of-type(4)": {
						left: tokens.stepper.buttonLeft[3],
						"&::after": {
							width: 35,
							height: 35,
							backgroundImage: rhythmGameStaminaSiscaMaxImage,
							backgroundSize: "35px 35px",
						},
					},
				}),
				...withinActions({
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
					"&.Mui-disabled": {
						color: tokens.colors.text,
						background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
						"&::before": {
							content: '""',
							display: "block",
							position: "absolute",
							inset: 0,
							width: "100%",
							minWidth: 0,
							height: "100%",
							minHeight: 0,
							border: 0,
							borderRadius: 0,
							background: "rgba(0, 0, 0, 0.313726)",
							maskImage: rhythmGameOptionOkButtonImage,
							maskPosition: "center",
							maskRepeat: "no-repeat",
							maskSize: "100% 100%",
						},
					},
					"&.MuiButton-colorError.Mui-disabled": {
						"&::after": {
							content: '"素材が不足しています"',
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							position: "absolute",
							left: `calc(50% - ${tokens.footer.invalidWidth / 2}px)`,
							top: tokens.footer.invalidTop,
							width: tokens.footer.invalidWidth,
							height: tokens.footer.invalidHeight,
							background: tokens.colors.shortage,
							color: tokens.colors.text,
							fontSize: tokens.footer.invalidFontSize,
						},
					},
				}),
			},
		},
	},
	MuiImageList: {
		styleOverrides: {
			root: withinContent({
				position: "absolute",
				left: tokens.stepper.iconsLeft,
				top: tokens.stepper.iconsTop,
				display: "grid",
				gridTemplateColumns: `repeat(5, ${tokens.stepper.iconWidth}px) !important`,
				width: tokens.stepper.iconWidth * 5,
				height: tokens.stepper.iconHeight,
				margin: 0,
				gap: "0 !important",
				overflow: "visible",
			}),
		},
	},
	MuiImageListItem: {
		styleOverrides: {
			root: withinContent({
				width: tokens.stepper.iconWidth,
				height: `${tokens.stepper.iconHeight}px !important`,
			}),
		},
	},
	MuiDivider: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				left: `calc(50% - ${tokens.resource.dotLineWidth / 2}px)`,
				top: tokens.body.top + tokens.resource.dotLineTop,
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
