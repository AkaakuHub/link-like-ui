import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { musicSelectFilterCharacterCheckImage } from "../musicSelectFilterImages";
import { musicSelectFilterTokens } from "../musicSelectFilterTokens";
import {
	rhythmGameOptionCancelButtonImage,
	rhythmGameOptionOkButtonImage,
} from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const tokens = musicSelectFilterTokens;
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="楽曲絞り込み"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});

const filterGrid = (
	cellWidth: number,
	cellHeight: number,
	columnGap: number,
	rowGap: number,
): CSSObject => ({
	gridTemplateColumns: `repeat(${tokens.grid.columns}, ${cellWidth}px)`,
	gridAutoRows: `${cellHeight}px`,
	columnGap,
	rowGap,
});

export const musicSelectFilterOverrides: Components<Theme> = {
	MuiDialog: {
		styleOverrides: {
			paper: {
				[`&${paperSelector}`]: {
					...fitDialogToViewport(tokens.popup.width, tokens.popup.height),
					position: "relative",
					width: tokens.popup.width,
					minWidth: tokens.popup.width,
					maxWidth: "none",
					height: tokens.popup.height,
					maxHeight: "none",
					margin: 0,
					borderRadius: tokens.popup.radius,
					background: tokens.colors.paper,
					boxShadow: "0 0 12px 3px rgba(0, 0, 0, 0.3019607961177826)",
					overflow: "hidden",
					"&::before": { display: "none" },
					"& > .MuiDialogActions-root": {
						position: "absolute",
						inset: `${tokens.footer.top}px 0 auto`,
						width: tokens.popup.width,
						height: tokens.footer.height,
						padding: 0,
						transform: "none",
					},
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="楽曲絞り込みをキャンセル"]':
						{
							left: tokens.footer.cancelLeft,
						},
					'& > .MuiDialogActions-root > .MuiButton-root[aria-label="楽曲絞り込みを決定"]':
						{
							left: tokens.footer.okLeft,
						},
				},
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="楽曲絞り込み"]': {
					boxSizing: "border-box",
					position: "absolute",
					left: tokens.scroll.left,
					top: tokens.scroll.top,
					width: tokens.scroll.width,
					height: tokens.scroll.height,
					maxHeight: "none",
					margin: 0,
					padding: 0,
					overflowX: "hidden",
					overflowY: "auto",
					scrollbarColor: `${tokens.colors.primary} transparent`,
					scrollbarWidth: "auto",
					"&::-webkit-scrollbar": { width: tokens.scroll.scrollbarWidth },
					"&::-webkit-scrollbar-track": { background: "transparent" },
					"&::-webkit-scrollbar-thumb": {
						borderRadius: 6,
						background: tokens.colors.primary,
					},
					"&::-webkit-scrollbar-button": {
						display: "block",
						height: 10,
						background: "transparent",
					},
					'& > [data-filter-content="true"]': {
						boxSizing: "border-box",
						display: "flex",
						flexDirection: "column",
						alignItems: "flex-start",
						rowGap: tokens.scroll.sectionGap,
						width: tokens.section.width,
						margin: 0,
						padding: `0 0 ${tokens.scroll.paddingBottom}px`,
					},
				},
			}),
		},
	},
	MuiFormControl: {
		styleOverrides: {
			root: withinDialog({
				"&[data-filter-section]": {
					display: "flex",
					flex: "0 0 auto",
					width: tokens.section.width,
					margin: 0,
					padding: 0,
				},
			}),
		},
	},
	MuiFormLabel: {
		styleOverrides: {
			root: withinDialog({
				position: "relative",
				boxSizing: "border-box",
				flex: `0 0 ${tokens.section.titleHeight}px`,
				width: tokens.section.width,
				height: tokens.section.titleHeight,
				margin: 0,
				padding: `${tokens.section.labelTop}px ${tokens.section.labelRight}px 0 ${tokens.section.labelLeft}px`,
				color: tokens.colors.text,
				fontFamily: '"Rodin Pro EB", sans-serif',
				fontSize: tokens.section.fontSize,
				fontWeight: 800,
				lineHeight: `${tokens.section.labelHeight}px`,
				letterSpacing: `${tokens.section.characterSpacing}px`,
				"&.Mui-focused": { color: tokens.colors.text },
				"&::before": {
					position: "absolute",
					content: '""',
					left: tokens.section.iconLeft,
					top: tokens.section.iconTop,
					width: tokens.section.iconWidth,
					height: tokens.section.iconHeight,
					background: tokens.colors.sectionIcon,
				},
				"&::after": {
					position: "absolute",
					content: '""',
					left: tokens.section.lineLeft,
					top: tokens.section.lineTop,
					width: tokens.section.lineWidth,
					height: tokens.section.lineHeight,
					background: tokens.colors.primary,
				},
			}),
		},
	},
	MuiFormGroup: {
		styleOverrides: {
			root: withinDialog({
				"&[data-filter-grid]": {
					boxSizing: "border-box",
					display: "grid",
					alignContent: "start",
					justifyContent: "start",
					width: tokens.section.width,
					margin: 0,
					padding: `${tokens.grid.paddingTop}px 0 0 ${tokens.grid.paddingLeft}px`,
				},
				'&[data-filter-grid="standard"]': filterGrid(
					tokens.grid.standard.cellWidth,
					tokens.grid.standard.cellHeight,
					tokens.grid.standard.columnGap,
					tokens.grid.standard.rowGap,
				),
				'&[data-filter-grid="song"]': filterGrid(
					tokens.grid.song.cellWidth,
					tokens.grid.song.cellHeight,
					tokens.grid.song.columnGap,
					tokens.grid.song.rowGap,
				),
				'&[data-filter-grid="unit"]': filterGrid(
					tokens.grid.unit.cellWidth,
					tokens.grid.unit.cellHeight,
					tokens.grid.unit.columnGap,
					tokens.grid.unit.rowGap,
				),
				'&[data-filter-grid="character"]': filterGrid(
					tokens.grid.character.cellWidth,
					tokens.grid.character.cellHeight,
					tokens.grid.character.columnGap,
					tokens.grid.character.rowGap,
				),
			}),
		},
	},
	MuiFormControlLabel: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				alignItems: "flex-start",
				width: "100%",
				height: "100%",
				margin: 0,
				padding: 0,
				columnGap: tokens.radio.labelGap,
				"& .MuiFormControlLabel-label": {
					display: "flex",
					alignItems: "center",
					minWidth: 0,
					height: tokens.radio.size,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.radio.fontSize,
					fontWeight: 800,
					lineHeight: 1.4,
					whiteSpace: "normal",
				},
				'[data-filter-grid="song"] & .MuiFormControlLabel-label': {
					height: tokens.grid.song.cellHeight,
					transform: "translateY(10px)",
				},
				'[data-filter-grid="unit"] & .MuiFormControlLabel-label': {
					height: tokens.grid.unit.cellHeight - 7.836900234222412,
					transform: "translateY(7.836900234222412px)",
				},
				"&:has(> .MuiCheckbox-root)": {
					paddingLeft: tokens.checkbox.left,
					columnGap: tokens.checkbox.labelGap,
				},
				"&:has(> .MuiCheckbox-root) .MuiFormControlLabel-label": {
					height: tokens.grid.character.cellHeight,
					fontFamily: '"Rodin Pro B", sans-serif',
					fontWeight: 700,
				},
			}),
		},
	},
	MuiRadio: {
		styleOverrides: {
			root: withinDialog({
				position: "relative",
				flex: `0 0 ${tokens.radio.size}px`,
				width: tokens.radio.size,
				height: tokens.radio.size,
				padding: 0,
				borderRadius: "50%",
				background: tokens.colors.primary,
				color: "transparent",
				"& svg": { display: "none" },
				"&::before": {
					position: "absolute",
					content: '""',
					inset: tokens.radio.innerInset,
					borderRadius: "50%",
					background: tokens.colors.text,
				},
				"&::after": {
					position: "absolute",
					content: '""',
					inset: tokens.radio.checkInset,
					borderRadius: "50%",
					background: "transparent",
				},
				"&.Mui-checked::after": { background: tokens.colors.active },
				"&:hover": { background: tokens.colors.primary },
			}),
		},
	},
	MuiCheckbox: {
		styleOverrides: {
			root: withinDialog({
				position: "relative",
				flex: `0 0 ${tokens.checkbox.size}px`,
				width: tokens.checkbox.size,
				height: tokens.checkbox.size,
				marginTop:
					(tokens.grid.character.cellHeight - tokens.checkbox.size) / 2,
				padding: 0,
				borderRadius: tokens.checkbox.radius,
				background: tokens.colors.primary,
				color: "transparent",
				"& svg": { display: "none" },
				"&::before": {
					position: "absolute",
					content: '""',
					inset: tokens.checkbox.innerInset,
					borderRadius: tokens.checkbox.radius,
					background: tokens.colors.text,
				},
				"&::after": {
					position: "absolute",
					content: '""',
					left: "50%",
					top: "50%",
					width: tokens.checkbox.checkWidth,
					height: tokens.checkbox.checkHeight,
					transform: "translate(-50%, -50%)",
					background: "transparent",
				},
				"&.Mui-checked::after": {
					background: `${musicSelectFilterCharacterCheckImage} center / 100% 100% no-repeat`,
				},
				"&:hover": { background: tokens.colors.primary },
			}),
		},
	},
	MuiDialogActions: {
		styleOverrides: {
			root: withinDialog({
				alignItems: "flex-start",
				justifyContent: "flex-start",
				"& > :not(style) ~ :not(style)": { marginLeft: 0 },
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="楽曲絞り込みをキャンセル"], &[aria-label="楽曲絞り込みを決定"]':
					{
						position: "absolute",
						top: tokens.footer.buttonTop,
						width: tokens.footer.buttonWidth,
						minWidth: tokens.footer.buttonWidth,
						height: tokens.footer.buttonHeight,
						padding: 0,
						border: 0,
						borderRadius: 0,
						color: tokens.colors.text,
						fontFamily: '"Rodin Pro B", sans-serif',
						fontWeight: 700,
						boxShadow: "none",
						"&::before, &::after": { display: "none" },
					},
				'&[aria-label="楽曲絞り込みをキャンセル"]': {
					left: tokens.footer.cancelLeft,
					background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
					fontSize: 30,
				},
				'&[aria-label="楽曲絞り込みを決定"]': {
					left: tokens.footer.okLeft,
					background: `${rhythmGameOptionOkButtonImage} center / 100% 100% no-repeat`,
					fontSize: 36,
				},
			}),
		},
	},
};
