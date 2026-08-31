import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { schoolIdolStageLearningMasteryBonusTokens as tokens } from "../schoolIdolStageLearningMasteryBonusTokens";
import { fitDialogToViewport } from "./dialogViewport";

const contentSelector =
	'.MuiDialogContent-root[aria-label="習得済み楽曲マスタリーボーナス"]';
const paperSelector = `.MuiDialog-paper:has(> ${contentSelector})`;
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const absoluteRect = (
	left: number,
	top: number,
	width: number,
	height: number,
): CSSObject => ({
	position: "absolute",
	boxSizing: "border-box",
	left,
	top,
	width,
	height,
});
const text = (
	fontSize: number,
	color: string = tokens.colors.contentText,
): CSSObject => ({
	margin: 0,
	padding: 0,
	color,
	fontFamily: '"Rodin Pro EB", sans-serif',
	fontSize,
	fontWeight: 800,
	lineHeight: 1,
});

export const schoolIdolStageLearningMasteryBonusOverrides: Components<Theme> = {
	MuiDialog: {
		styleOverrides: {
			paper: {
				[`&${paperSelector}`]: {
					...fitDialogToViewport(tokens.popup.width, tokens.popup.height),
					position: "relative",
					boxSizing: "border-box",
					width: tokens.popup.width,
					minWidth: tokens.popup.width,
					maxWidth: "none",
					height: tokens.popup.height,
					maxHeight: "none",
					margin: 0,
					padding: 0,
					borderStyle: "solid",
					borderColor: "transparent",
					borderWidth: tokens.popup.borderWidth,
					borderRadius: 0,
					borderImageSource: tokens.popup.image,
					borderImageSlice: tokens.popup.borderSlice,
					borderImageRepeat: "stretch",
					borderImageWidth: 1,
					background: "transparent",
					boxShadow: "none",
					overflow: "visible",
					"&::before": { display: "none" },
				},
			},
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: withinDialog({
				...absoluteRect(
					tokens.title.left - tokens.popup.borderWidth,
					tokens.title.top - tokens.popup.borderWidth,
					tokens.title.width,
					tokens.title.height,
				),
				...text(tokens.title.fontSize, tokens.colors.titleText),
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				textAlign: "center",
				whiteSpace: "nowrap",
				WebkitTextStroke: `1px ${tokens.colors.titleOutline}`,
				textShadow: `1px 3px 0 ${tokens.colors.titleOutline}`,
				"&::before, &::after": {
					content: '""',
					position: "absolute",
					left: tokens.line.left - tokens.title.left,
					width: tokens.line.width,
					height: tokens.line.height,
					background: `${tokens.line.image} center / 100% 100% no-repeat`,
				},
				"&::before": { top: tokens.line.top[0] - tokens.title.top },
				"&::after": { top: tokens.line.top[1] - tokens.title.top },
			}),
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				[`&${contentSelector}`]: {
					position: "absolute",
					inset: `${-tokens.popup.borderWidth}px`,
					boxSizing: "border-box",
					width: tokens.popup.width,
					height: tokens.popup.height,
					margin: 0,
					padding: 0,
					border: 0,
					overflow: "visible",
					"[data-learning-mastery-members]": {
						...absoluteRect(
							tokens.members.left,
							tokens.members.top,
							tokens.members.width,
							0,
						),
						display: "grid",
						gridTemplateColumns: `repeat(${tokens.members.columns}, ${tokens.members.cellSize}px)`,
						gridAutoRows: tokens.members.cellSize,
						gap: tokens.members.gap,
					},
					"[data-learning-mastery-member-name]": {
						...absoluteRect(
							tokens.memberName.left,
							tokens.memberName.top,
							tokens.memberName.width,
							tokens.memberName.height,
						),
						backgroundPosition: "left top",
						backgroundSize: "100% 100%",
						backgroundRepeat: "no-repeat",
					},
					...Object.fromEntries(
						Object.entries(tokens.memberName.images).map(([id, image]) => [
							`[data-learning-mastery-member-name="${id}"]`,
							{ backgroundImage: image },
						]),
					),
					"[data-learning-mastery-body]": {
						...absoluteRect(
							tokens.body.left,
							tokens.body.top,
							tokens.body.width,
							tokens.body.height,
						),
						overflowX: "hidden",
						overflowY: "auto",
						scrollbarWidth: "none",
						"&::-webkit-scrollbar": { display: "none" },
					},
					"[data-learning-mastery-cell]": {
						position: "relative",
						boxSizing: "border-box",
						left: tokens.cell.left,
						width: tokens.cell.width,
					},
					"[data-learning-mastery-section]": {
						...text(26, tokens.colors.sectionText),
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: tokens.cell.sectionBorder,
						borderImageSource: tokens.cell.sectionImage,
						borderImageSlice: "0 23 fill",
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
						textAlign: "center",
					},
					'[data-learning-mastery-section="level"]': absoluteRect(
						tokens.cell.masteryTitle.left,
						tokens.cell.masteryTitle.top,
						tokens.cell.masteryTitle.width,
						tokens.cell.masteryTitle.height,
					),
					'[data-learning-mastery-section="skill"]': absoluteRect(
						tokens.cell.bonusTitle.left,
						tokens.cell.bonusTitle.top,
						tokens.cell.bonusTitle.width,
						tokens.cell.bonusTitle.height,
					),
					"[data-learning-mastery-level]": {
						...absoluteRect(
							tokens.cell.masteryLevel.left,
							tokens.cell.masteryLevel.top,
							tokens.cell.masteryLevel.width,
							tokens.cell.masteryLevel.height,
						),
						...text(36),
						display: "flex",
						alignItems: "center",
					},
					"[data-learning-mastery-bonus-text]": {
						...absoluteRect(
							tokens.cell.bonusText.left,
							tokens.cell.bonusText.top,
							tokens.cell.bonusText.width,
							tokens.cell.bonusText.height,
						),
						...text(24),
						lineHeight: 1.25,
					},
					"[data-learning-mastery-no-skill]": {
						...absoluteRect(
							tokens.cell.noSkill.left,
							tokens.cell.noSkill.top,
							tokens.cell.noSkill.width,
							tokens.cell.noSkill.height,
						),
						...text(32),
						display: "flex",
						alignItems: "center",
					},
					"[data-learning-mastery-skills]": {
						position: "absolute",
						left: 5,
						top: tokens.cell.skillsTop,
						width: tokens.cell.skill.width,
					},
					"[data-learning-mastery-skill]": {
						position: "relative",
						boxSizing: "border-box",
						width: tokens.cell.skill.width,
						height: tokens.cell.skill.height,
						"&::after": {
							content: '""',
							position: "absolute",
							left: 0,
							bottom: 0,
							width: tokens.cell.width,
							height: 2,
							background: `${tokens.cell.skill.lineImage} center / 100% 100% no-repeat`,
						},
					},
					"[data-learning-mastery-skill-icon]": {
						...absoluteRect(
							tokens.cell.skill.icon.left,
							tokens.cell.skill.icon.top,
							tokens.cell.skill.icon.size,
							tokens.cell.skill.icon.size,
						),
						backgroundPosition: "center",
						backgroundSize: "100% 100%",
						backgroundRepeat: "no-repeat",
					},
					...Object.fromEntries(
						Object.entries(tokens.cell.skillImages).map(([id, image]) => [
							`[data-learning-mastery-skill-icon="${id}"]`,
							{ backgroundImage: image },
						]),
					),
					"[data-learning-mastery-skill-level]": {
						...absoluteRect(
							tokens.cell.skill.level.left,
							tokens.cell.skill.level.top,
							tokens.cell.skill.level.width,
							tokens.cell.skill.level.height,
						),
						...text(30),
						textAlign: "center",
					},
					"[data-learning-mastery-skill-name]": {
						...absoluteRect(
							tokens.cell.skill.name.left,
							tokens.cell.skill.name.top,
							tokens.cell.skill.name.width,
							tokens.cell.skill.name.height,
						),
						...text(30),
						display: "flex",
						alignItems: "center",
					},
					"[data-learning-mastery-skill-effect]": {
						...absoluteRect(
							tokens.cell.skill.effect.left,
							tokens.cell.skill.effect.top,
							tokens.cell.skill.effect.width,
							tokens.cell.skill.effect.height,
						),
						...text(24),
						lineHeight: 1.25,
					},
				},
			}),
		},
	},
	MuiButtonBase: {
		styleOverrides: {
			root: withinDialog({
				"&[data-learning-mastery-member]": {
					position: "relative",
					boxSizing: "border-box",
					width: tokens.members.cellSize,
					height: tokens.members.cellSize,
					margin: 0,
					padding: 0,
					borderRadius: "50%",
					overflow: "visible",
					'&[data-selected="true"]::after': {
						content: '""',
						position: "absolute",
						zIndex: 2,
						left: "50%",
						top: "50%",
						width: tokens.members.selectSize,
						height: tokens.members.selectSize,
						background: `${tokens.members.selectImage} center / 100% 100% no-repeat`,
						transform: "translate(-50%, -50%)",
					},
				},
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinDialog({
				"&[data-learning-mastery-avatar]": {
					position: "relative",
					boxSizing: "border-box",
					width: tokens.members.cellSize,
					height: tokens.members.cellSize,
					border: 0,
					borderRadius: "50%",
					background: "transparent",
					overflow: "visible",
					"&::before, &::after": {
						content: '""',
						position: "absolute",
						boxSizing: "border-box",
						borderRadius: "50%",
					},
					"&::before": {
						inset: 2,
						backgroundColor: "#ffffff",
						backgroundPosition: "center",
						backgroundSize: "100% 100%",
						backgroundRepeat: "no-repeat",
						boxShadow: "0 0 8px 2px #000000",
					},
					"&::after": { inset: 0, border: "3px solid currentColor" },
					...Object.fromEntries(
						Object.entries(tokens.members.images).map(([id, image]) => [
							`&[data-learning-mastery-avatar="${id}"]::before`,
							{ backgroundImage: image },
						]),
					),
					...Object.fromEntries(
						Object.entries(tokens.members.colors).map(([id, color]) => [
							`&[data-learning-mastery-avatar="${id}"]`,
							{ color },
						]),
					),
				},
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				position: "absolute",
				inset: `${-tokens.popup.borderWidth}px`,
				width: tokens.popup.width,
				height: tokens.popup.height,
				padding: 0,
				pointerEvents: "none",
				"& > .MuiButton-root.MuiButton-root": {
					...absoluteRect(
						tokens.button.left,
						tokens.button.top,
						tokens.button.width,
						tokens.button.height,
					),
					...text(tokens.button.fontSize),
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					minWidth: tokens.button.width,
					padding: `0 0 ${tokens.button.height - tokens.button.labelHeight}px`,
					color: tokens.colors.buttonText,
					background: "transparent !important",
					pointerEvents: "auto",
					"&::before": {
						content: '""',
						display: "block !important",
						boxSizing: "border-box",
						inset: 0,
						borderStyle: "solid",
						borderColor: "transparent",
						borderWidth: tokens.button.borderWidth,
						borderImageSource: tokens.button.image,
						borderImageSlice: tokens.button.borderSlice,
						borderImageRepeat: "stretch",
						borderImageWidth: 1,
					},
					"&::after": { display: "none" },
				},
			}),
		},
	},
};
