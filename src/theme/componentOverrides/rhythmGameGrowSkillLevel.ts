import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import {
	rhythmGameGrowSkillLevelArrowImage,
	rhythmGameGrowSkillLevelDotLineImage,
} from "../rhythmGameGrowSkillLevelImages";
import { rhythmGameGrowSkillLevelTokens } from "../rhythmGameGrowSkillLevelTokens";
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
} from "../rhythmGameStaminaSiscaImages";

const tokens = rhythmGameGrowSkillLevelTokens;
const skillPaperSelector =
	".MuiDialog-scrollBody .MuiDialog-paperFullWidth.MuiDialog-paperWidthMd";
const centerSkillPaperSelector =
	".MuiDialog-scrollPaper .MuiDialog-paperFullWidth.MuiDialog-paperWidthMd";
const paperSelectors = [skillPaperSelector, centerSkillPaperSelector] as const;
const withinGrowSkillDialog = (style: CSSObject): CSSObject => ({
	[paperSelectors.map((paper) => `${paper} &`).join(", ")]: style,
});
const withinGrowSkillContent = (style: CSSObject): CSSObject => ({
	[paperSelectors
		.map((paper) => `${paper} .MuiDialogContent-root &`)
		.join(", ")]: style,
});
const withinGrowSkillActions = (style: CSSObject): CSSObject => ({
	[paperSelectors
		.map((paper) => `${paper} .MuiDialogActions-root &`)
		.join(", ")]: style,
});
const withinGrowSkillDirectChildren = (
	parents: readonly string[],
	style: CSSObject,
): CSSObject => ({
	[paperSelectors
		.flatMap((paper) =>
			parents.map((parent) => `${paper} .MuiDialogContent-root ${parent} > &`),
		)
		.join(", ")]: style,
});
const withinGrowSkillAncestor = (
	ancestor: string,
	style: CSSObject,
): CSSObject => ({
	[paperSelectors
		.map((paper) => `${paper} .MuiDialogContent-root ${ancestor} &`)
		.join(", ")]: style,
});
const withinSkillState = (style: CSSObject): CSSObject =>
	Object.fromEntries(
		paperSelectors.flatMap((paper) => [
			[
				`${paper} [aria-label="スキルパラメータ"] > [aria-label="強化前"] &`,
				style,
			],
			[
				`${paper} [aria-label="スキルパラメータ"] > [aria-label="強化後"] &`,
				style,
			],
		]),
	);
const withinLevelStepper = (style: CSSObject): CSSObject => ({
	[paperSelectors
		.map((paper) => `${paper} [aria-label="強化後レベル指定"] &`)
		.join(", ")]: style,
});

export const rhythmGameGrowStepButtonStyle: CSSObject = {
	position: "absolute",
	top: 0,
	width: tokens.stepper.buttonSize,
	minWidth: tokens.stepper.buttonSize,
	height: tokens.stepper.buttonSize,
	padding: 0,
	border: `4px solid ${tokens.colors.buttonOuter}`,
	borderRadius: "50%",
	background: tokens.colors.buttonInner,
	boxShadow: "inset 0 0 0 4px #ffffff",
	transition: "transform 100ms linear",
	"&:active": { transform: "scale(0.9)" },
	"&::before": {
		content: '""',
		position: "absolute",
		zIndex: 0,
		left: 8,
		top: 8,
		width: 56,
		height: 56,
		border: 0,
		borderRadius: "50%",
		backgroundImage: `${rhythmGameStaminaSiscaShineImage}, ${rhythmGameStaminaSiscaDotImage}`,
		backgroundPosition: "center -3px, calc(100% + 3px) calc(100% + 25px)",
		backgroundRepeat: "no-repeat",
		backgroundSize:
			"113.78289794921875px 33.82160186767578px, 102.24539947509766px 102.24539947509766px",
		opacity: 1,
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
};

export const rhythmGameGrowSkillLevelOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinGrowSkillDialog({
				boxSizing: "border-box",
				position: "absolute",
				left: 0,
				top: tokens.header.titleTop,
				width: "100%",
				height: tokens.header.titleHeight,
				margin: 0,
				padding: 0,
				border: 0,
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
			root: withinGrowSkillDialog({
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
			root: withinGrowSkillDialog({
				boxSizing: "border-box",
				display: "flex",
				alignItems: "center",
				flexDirection: "column",
				position: "absolute",
				left: tokens.body.left,
				top: tokens.body.top,
				width: tokens.body.width,
				height: tokens.body.height,
				margin: 0,
				padding: `${tokens.body.contentTopPadding}px 0 0`,
				gap: tokens.body.sectionGap,
				border: 0,
				background: "transparent",
				overflowX: "hidden",
				overflowY: "auto",
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: {
				...withinGrowSkillContent({
					'&[aria-label="スキルパラメータ"]': {
						flex: "0 0 auto",
						alignItems: "center",
						width: tokens.parameter.width,
						gap: tokens.parameter.stateGap,
					},
					'&[aria-label="強化前"], &[aria-label="強化後"]': {
						position: "relative",
						flex: "0 0 auto",
						alignItems: "flex-start",
						width: tokens.parameter.stateWidth,
						gap: tokens.parameter.textGap,
					},
					'&[aria-label="スキルレベル"]': {
						position: "absolute",
						right: tokens.parameter.levelRight,
						top: tokens.parameter.levelTop,
						width: tokens.parameter.levelWidth,
						height: tokens.parameter.levelHeight,
					},
					'&[aria-label="強化後レベル指定"]': {
						position: "relative",
						flex: `0 0 ${tokens.stepper.height}px`,
						width: tokens.stepper.width,
						height: tokens.stepper.height,
					},
					'&[aria-label="必要素材"]': {
						flex: "0 0 auto",
						alignItems: "center",
						width: tokens.resource.width,
						gap: tokens.resource.childGap,
					},
				}),
			},
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: {
				...withinSkillState({
					width: tokens.parameter.textWidth,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.parameter.descriptionFontSize,
					fontWeight: 700,
					lineHeight: 1.2,
					"&.MuiTypography-h6": {
						fontFamily: '"Rodin Pro EB", sans-serif',
						fontSize: tokens.parameter.nameFontSize,
						fontWeight: 800,
						lineHeight: 1,
					},
				}),
				[`${skillPaperSelector} .MuiDialogContent-root [aria-label="強化前"] > &.MuiTypography-h6`]:
					{
						fontSize: 18,
						whiteSpace: "nowrap",
					},
				[`${centerSkillPaperSelector} .MuiDialogContent-root [aria-label="強化前"] > &, ${centerSkillPaperSelector} .MuiDialogContent-root [aria-label="強化後"] > &`]:
					{
						width: 650,
					},
				...withinGrowSkillDirectChildren(['[aria-label="スキルレベル"]'], {
					position: "absolute",
					top: 0,
					height: "100%",
					width: "50%",
					fontFamily: '"Rodin Pro B", sans-serif',
					fontWeight: 700,
					lineHeight: `${tokens.parameter.levelHeight}px`,
					"&:first-of-type": {
						left: 0,
						fontSize: tokens.parameter.levelLabelFontSize,
					},
					"&:last-of-type": {
						right: 0,
						fontSize: tokens.parameter.levelValueFontSize,
						textAlign: "right",
					},
				}),
				...withinGrowSkillDirectChildren(['[aria-label="強化後レベル指定"]'], {
					position: "absolute",
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontWeight: 700,
					lineHeight: 1,
					"&:first-of-type": {
						left: tokens.stepper.levelLeft,
						top: tokens.stepper.levelTop,
						width: tokens.stepper.levelWidth,
						height: tokens.stepper.levelHeight,
						fontSize: tokens.stepper.levelFontSize,
					},
					"&:last-of-type": {
						left: tokens.stepper.valueLeft,
						top: tokens.stepper.valueTop,
						width: tokens.stepper.valueWidth,
						height: tokens.stepper.valueHeight,
						fontSize: tokens.stepper.valueFontSize,
					},
				}),
			},
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: {
				...withinGrowSkillContent({
					'&[aria-label="強化後へ"]': {
						width: tokens.parameter.arrowWidth,
						height: tokens.parameter.arrowHeight,
						borderRadius: 0,
						background: `${rhythmGameGrowSkillLevelArrowImage} center / 100% 100% no-repeat`,
					},
				}),
				...withinGrowSkillAncestor('[aria-label="必要素材"]', {
					boxSizing: "border-box",
					position: "relative",
					left: 0,
					top: 0,
					width: tokens.resource.cellSize,
					height: tokens.resource.cellSize,
					minWidth: tokens.resource.cellSize,
					minHeight: tokens.resource.cellSize,
					border: 0,
					borderRadius: 0,
					background: tokens.colors.text,
				}),
			},
		},
	},
	MuiBadge: {
		styleOverrides: {
			root: {
				...withinGrowSkillAncestor('[aria-label="必要素材"]', {
					position: "relative",
					left: 0,
					top: 0,
					width: tokens.resource.cellSize,
					height: tokens.resource.cellSize,
					"& .MuiBadge-colorError": {
						background: tokens.colors.buttonOuter,
						color: tokens.colors.shortage,
					},
				}),
				[`${centerSkillPaperSelector} [aria-label="必要素材"] & .MuiBadge-badge`]:
					{
						left: "50%",
						right: "auto",
						top: "auto",
						bottom: -10,
						width: 126,
						height: 20,
						minWidth: 126,
						padding: "0 8px",
						fontSize: 16.6,
						transform: "translateX(-50%)",
					},
			},
		},
	},
	MuiChip: {
		styleOverrides: {
			root: {
				...withinGrowSkillDirectChildren(
					['[aria-label="強化前"]', '[aria-label="強化後"]'],
					{
						position: "absolute",
						right: tokens.parameter.apRight,
						width: tokens.parameter.apWidth,
						height: tokens.parameter.apHeight,
						borderRadius: 100,
						background: tokens.colors.accent,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro B", sans-serif',
						fontSize: tokens.parameter.apFontSize,
						fontWeight: 700,
						"& .MuiChip-label": {
							display: "flex",
							justifyContent: "space-between",
							width: "100%",
							padding: "0 24px",
						},
					},
				),
				...withinGrowSkillDirectChildren(['[aria-label="強化前"]'], {
					top: tokens.parameter.previousApTop - tokens.parameter.apHeight,
				}),
				...withinGrowSkillDirectChildren(['[aria-label="強化後"]'], {
					top: tokens.parameter.afterApTop - tokens.parameter.apHeight,
				}),
				...withinGrowSkillDirectChildren(['[aria-label="必要素材"]'], {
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
	MuiButton: {
		styleOverrides: {
			root: {
				...withinLevelStepper({
					...rhythmGameGrowStepButtonStyle,
					"&.Mui-disabled": {
						filter: "brightness(68.62745%)",
					},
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
				...withinGrowSkillActions({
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
					transition: "transform 100ms linear",
					"&::before": { display: "none" },
					"&:active": { transform: "scale(0.9)" },
					"&:nth-of-type(1)": {
						left: tokens.footer.buttonLeft[0],
						background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					},
					"&:nth-of-type(2)": { left: tokens.footer.buttonLeft[1] },
					"&.Mui-disabled": {
						color: tokens.colors.text,
						background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
						boxShadow: "inset 0 0 0 100px rgba(0, 0, 0, 0.313726)",
						"&::before": {
							boxSizing: "border-box",
							display: "block",
							position: "absolute",
							left: "calc(50% - 50.8089485168457px)",
							top: 4.904299736022949,
							width: 101.6178970336914,
							height: 12.191399574279785,
							minWidth: 0,
							minHeight: 0,
							border: 0,
							background: tokens.colors.invalid,
							content: '""',
							zIndex: 1,
						},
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
							borderRadius: 0,
							background: tokens.colors.invalid,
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
			root: withinGrowSkillDirectChildren(['[aria-label="必要素材"]'], {
				display: "grid",
				gridTemplateColumns: `repeat(auto-fit, ${tokens.resource.cellSize}px) !important`,
				gridAutoRows: `${tokens.resource.cellSize}px`,
				justifyContent: "center",
				width: tokens.resource.itemsWidth,
				height: "auto !important",
				minHeight: tokens.resource.cellSize,
				margin: 0,
				gap: `${tokens.resource.rowGap}px ${tokens.resource.columnGap}px !important`,
				overflow: "visible",
			}),
		},
	},
	MuiImageListItem: {
		styleOverrides: {
			root: withinGrowSkillAncestor('[aria-label="必要素材"]', {
				width: tokens.resource.cellSize,
				height: `${tokens.resource.cellSize}px !important`,
			}),
		},
	},
	MuiDivider: {
		styleOverrides: {
			root: {
				...withinGrowSkillDirectChildren(['[aria-label="必要素材"]'], {
					width: tokens.resource.cellSize,
					height: tokens.resource.spaceHeight,
					border: 0,
				}),
				[paperSelectors
					.map((paper) => `${paper} .MuiDialogContent-root > &`)
					.join(", ")]: {
					flex: `0 0 ${tokens.resource.dotLineHeight}px`,
					width: tokens.resource.dotLineWidth,
					height: tokens.resource.dotLineHeight,
					border: 0,
					background: `${rhythmGameGrowSkillLevelDotLineImage} left top / 572px 6px repeat-x`,
				},
			},
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinGrowSkillDialog({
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
