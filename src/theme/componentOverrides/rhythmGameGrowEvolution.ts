import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { rhythmGameAutoConfigCloseImage } from "../rhythmGameAutoConfigImages";
import {
	rhythmGameGrowEvolutionCanGrowMarkerImage,
	rhythmGameGrowEvolutionSmartphoneImage,
} from "../rhythmGameGrowEvolutionImages";
import { rhythmGameGrowEvolutionTokens } from "../rhythmGameGrowEvolutionTokens";
import {
	rhythmGameGrowSkillLevelArrowImage,
	rhythmGameGrowSkillLevelDotLineImage,
} from "../rhythmGameGrowSkillLevelImages";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";

const tokens = rhythmGameGrowEvolutionTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root > [aria-label="特訓パラメータ"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} > .MuiDialogContent-root &`]: style,
});
const withinContentDirectChildren = (
	parents: readonly string[],
	style: CSSObject,
): CSSObject => ({
	[parents
		.map((parent) => `${paperSelector} > .MuiDialogContent-root ${parent} > &`)
		.join(", ")]: style,
});
const withinActions = (style: CSSObject): CSSObject => ({
	[`${paperSelector} > .MuiDialogActions-root &`]: style,
});

const footerButtonStyle: CSSObject = {
	position: "relative",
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
	"&:first-of-type": {
		background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
	},
	"&&.Mui-disabled": {
		color: tokens.colors.text,
		background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
	},
};

export const rhythmGameGrowEvolutionOverrides: Components<Theme> = {
	MuiDialogTitle: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				flex: `0 0 ${tokens.header.height}px`,
				alignItems: "flex-start",
				position: "relative",
				inset: "auto",
				left: 0,
				top: 0,
				width: "100%",
				height: tokens.header.height,
				margin: 0,
				padding: `${tokens.header.titleTop}px 0 0`,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.header.titleFontSize,
				fontWeight: 800,
				lineHeight: `${tokens.header.titleHeight}px`,
				"&::after": {
					content: '""',
					position: "absolute",
					left: tokens.header.lineLeft,
					bottom: 0,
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
				zIndex: 2,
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
				flex: "0 0 auto",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				position: "relative",
				inset: "auto",
				left: 0,
				top: 0,
				width: "100%",
				height: "auto",
				maxHeight: "none",
				margin: 0,
				padding: `${tokens.body.paddingTop}px 0 0`,
				border: 0,
				background: "transparent",
				overflow: "hidden",
				"&::before, &::after": { display: "none" },
			}),
		},
	},
	MuiStack: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="特訓パラメータ"]': {
					display: "flex",
					flexDirection: "column",
					gap: tokens.parameter.rowGap,
					width: "100%",
					paddingBottom: tokens.parameter.bottomPadding,
				},
				'&[aria-label="スタイルLv上限"], &[aria-label="スキルAP"]': {
					position: "relative",
					flex: `0 0 ${tokens.parameter.rowHeight}px`,
					width: tokens.parameter.rowWidth,
					height: tokens.parameter.rowHeight,
					marginLeft: tokens.parameter.rowLeft,
				},
				'&[aria-label="特訓解放内容"]': {
					boxSizing: "border-box",
					display: "flex",
					flexDirection: "row",
					alignItems: "center",
					gap: tokens.message.spacing,
					width: tokens.message.width,
					height: tokens.message.height,
					padding: tokens.message.padding,
					background: "#ffffff",
				},
				'&[aria-label="特訓必要素材"]': {
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: tokens.resource.spacing,
					width: "100%",
					paddingTop: tokens.resource.topPadding,
				},
				'&[aria-label="特訓素材一覧"]': {
					display: "grid",
					gridTemplateColumns: `repeat(5, ${tokens.resource.cellSize}px)`,
					gridAutoRows: tokens.resource.cellSize,
					columnGap: tokens.resource.columnGap,
					rowGap: 0,
					width: tokens.resource.itemsWidth,
					paddingBottom: tokens.resource.bottomPadding,
				},
				'&[aria-label="特訓縦画面注意"]': {
					position: "relative",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: tokens.attention.width,
					height: tokens.attention.height,
				},
			}),
		},
	},
	MuiChip: {
		styleOverrides: {
			root: {
				...withinContentDirectChildren(
					['[aria-label="スタイルLv上限"]', '[aria-label="スキルAP"]'],
					{
						position: "absolute",
						left: 0,
						top: 0,
						width: tokens.parameter.labelWidth,
						height: tokens.parameter.rowHeight,
						borderRadius: tokens.parameter.rowHeight / 2,
						background: tokens.colors.accent,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro EB", sans-serif',
						fontSize: tokens.parameter.labelFontSize,
						fontWeight: 800,
					},
				),
				...withinContentDirectChildren(['[aria-label="特訓必要素材"]'], {
					width: tokens.resource.labelWidth,
					height: tokens.resource.labelHeight,
					borderRadius: tokens.resource.labelHeight / 2,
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
					['[aria-label="スタイルLv上限"]', '[aria-label="スキルAP"]'],
					{
						position: "absolute",
						top: 6,
						height: tokens.parameter.valueHeight,
						margin: 0,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro EB", sans-serif',
						fontSize: tokens.parameter.valueFontSize,
						fontWeight: 800,
						lineHeight: 1,
						"&:nth-of-type(1)": {
							left: tokens.parameter.previousLeft,
							width: tokens.parameter.previousWidth,
						},
						"&:nth-of-type(2)": {
							left: tokens.parameter.afterLeft,
							width: tokens.parameter.afterWidth,
						},
					},
				),
				...withinContentDirectChildren(['[aria-label="特訓解放内容"]'], {
					flex: 1,
					margin: 0,
					color: tokens.colors.messageText,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.message.fontSize,
					fontWeight: 700,
					lineHeight: "50px",
					whiteSpace: "pre-line",
				}),
				...withinContentDirectChildren(['[aria-label="特訓縦画面注意"]'], {
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontSize: tokens.attention.fontSize,
					fontWeight: 700,
					lineHeight: 1,
				}),
			},
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinContent({
				borderRadius: 0,
				'&[aria-label="特訓変更後へ"]': {
					position: "absolute",
					left: tokens.parameter.arrowLeft,
					top: tokens.parameter.arrowTop,
					width: tokens.parameter.arrowWidth,
					height: tokens.parameter.arrowHeight,
					background: `${rhythmGameGrowSkillLevelArrowImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="特訓解放marker"]': {
					flex: `0 0 ${tokens.message.iconSize}px`,
					width: tokens.message.iconSize,
					height: tokens.message.iconSize,
					background: `${rhythmGameGrowEvolutionCanGrowMarkerImage} center / 100% 100% no-repeat`,
				},
				'&[aria-label="特訓注意marker"]': {
					position: "relative",
					width: tokens.attention.markerSize,
					height: tokens.attention.markerSize,
					marginRight: 5.271099090576172,
					borderRadius: "50%",
					background: "#ffffff",
					"&::after": {
						content: '""',
						position: "absolute",
						left: 8,
						top: 8,
						width: 4,
						height: 4,
						background: `${rhythmGameGrowEvolutionCanGrowMarkerImage} center / 100% 100% no-repeat`,
					},
				},
				'&[aria-label="縦画面切替"]': {
					width: tokens.attention.phoneWidth,
					height: tokens.attention.phoneHeight,
					marginLeft: 14.857803344726562,
					background: `${rhythmGameGrowEvolutionSmartphoneImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiDivider: {
		styleOverrides: {
			root: withinContent({
				flex: `0 0 ${tokens.dotLine.height}px`,
				width: tokens.dotLine.width,
				height: tokens.dotLine.height,
				border: 0,
				background: `${rhythmGameGrowSkillLevelDotLineImage} left top / 572px 6px repeat-x`,
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				flex: `0 0 ${tokens.footer.height}px`,
				display: "flex",
				alignItems: "flex-start",
				justifyContent: "center",
				position: "relative",
				inset: "auto",
				left: 0,
				top: 0,
				gap: tokens.footer.buttonGap,
				width: "100%",
				height: tokens.footer.height,
				padding: `0 0 ${tokens.footer.bottomPadding}px`,
				transform: "none",
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: {
				...withinActions(footerButtonStyle),
				[`${paperSelector} > .MuiDialogActions-root &.Mui-disabled::before`]: {
					content: '""',
					display: "block",
					position: "absolute",
					zIndex: 1,
					inset: 0,
					border: 0,
					borderImageSource: "none",
					filter: "none",
					background: "rgba(0, 0, 0, 0.313726)",
					maskImage: rhythmGameOptionOkButtonImage,
					maskPosition: "center",
					maskRepeat: "no-repeat",
					maskSize: "100% 100%",
				},
				[`${paperSelector} > .MuiDialogActions-root &.MuiButton-colorError.Mui-disabled::after`]:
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
};
