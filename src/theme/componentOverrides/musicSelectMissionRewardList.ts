import type { Components, CSSObject, Theme } from "@mui/material/styles";
import { musicSelectMissionImages } from "../musicSelectMissionImages";
import { musicSelectMissionRewardListImages as images } from "../musicSelectMissionRewardListImages";
import { musicSelectMissionRewardListTokens as tokens } from "../musicSelectMissionRewardListTokens";
import { rhythmGameOptionCancelButtonImage } from "../rhythmGameOptionImages";
import { fitDialogToViewport } from "./dialogViewport";

const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root[aria-label="ミッション報酬一覧"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const text: CSSObject = {
	color: "#fff",
	fontFamily: '"Rodin Pro B", sans-serif',
	fontWeight: 700,
};

export const musicSelectMissionRewardListOverrides: Components<Theme> = {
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
					background: tokens.colors.body,
					boxShadow: "0 0 12px 3px rgba(0, 0, 0, 0.3019607961177826)",
					overflow: "hidden",
					"&::before": { display: "none" },
					"& > .MuiTabs-root": {
						position: "absolute",
						zIndex: 2,
						left: 0,
						top: 0,
						width: tokens.left.width,
						height: tokens.popup.height,
						boxSizing: "border-box",
						background: tokens.colors.panel,
						borderRadius: "32px 0 0 32px",
						"&::before": { display: "none" },
						"& .MuiTabs-scroller": {
							overflow: "visible !important",
						},
						"& .MuiTabs-flexContainer": {
							position: "relative",
							display: "block",
							width: tokens.left.width,
							height: tokens.popup.height,
						},
						"& .MuiTabs-indicator": { display: "none" },
						"& .MuiTab-root": {
							...text,
							position: "absolute",
							right: 0,
							width: tokens.left.buttonWidth,
							minWidth: tokens.left.buttonWidth,
							height: tokens.left.buttonHeight,
							minHeight: tokens.left.buttonHeight,
							padding: 0,
							borderRadius: "20px 0 0 20px",
							background: tokens.colors.inactive,
							fontSize: 30,
							"&::before, &::after": { display: "none" },
							"&:nth-of-type(1)": { top: tokens.left.buttonTop },
							"&:nth-of-type(2)": {
								top:
									tokens.left.buttonTop +
									tokens.left.buttonHeight +
									tokens.left.buttonGap,
							},
							"&:nth-of-type(3)": {
								top:
									tokens.left.buttonTop +
									(tokens.left.buttonHeight + tokens.left.buttonGap) * 2,
							},
							"&:nth-of-type(4)": {
								top:
									tokens.left.buttonTop +
									(tokens.left.buttonHeight + tokens.left.buttonGap) * 3,
							},
							"&.Mui-selected": {
								background: tokens.colors.body,
								color: tokens.colors.selectedText,
							},
						},
					},
					"& > .MuiDialogActions-root": {
						position: "absolute",
						left: tokens.left.width,
						top: tokens.footer.top,
						width: tokens.popup.width - tokens.left.width,
						height: tokens.footer.height,
						padding: 0,
						background: tokens.colors.body,
						transform: "none",
						"& > .MuiButton-root": {
							...text,
							position: "absolute",
							left: tokens.footer.buttonLeft - tokens.left.width,
							top: tokens.footer.buttonTop,
							width: tokens.footer.buttonWidth,
							minWidth: tokens.footer.buttonWidth,
							height: tokens.footer.buttonHeight,
							padding: 0,
							border: 0,
							borderRadius: 0,
							background: `${rhythmGameOptionCancelButtonImage} center / 100% 100% no-repeat`,
							fontSize: 30,
							"&::before, &::after": { display: "none" },
						},
					},
				},
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				'&[aria-label="ミッション報酬一覧"]': {
					position: "absolute",
					left: tokens.right.left,
					top: tokens.right.top,
					width: tokens.right.width,
					height: tokens.right.height,
					padding: 0,
					background: tokens.colors.body,
					overflow: "hidden",
				},
			}),
		},
	},
	MuiList: {
		styleOverrides: {
			root: withinDialog({
				"&[data-mission-reward-list]": {
					boxSizing: "border-box",
					position: "absolute",
					inset: 0,
					display: "flex",
					flexDirection: "column",
					gap: tokens.list.cellGap,
					padding: `${tokens.list.paddingTop}px 0 ${tokens.list.paddingBottom}px ${tokens.list.paddingLeft}px`,
					overflowY: "auto",
					scrollbarColor: `${tokens.colors.panel} transparent`,
					scrollbarWidth: "thin",
				},
			}),
		},
	},
	MuiListItem: {
		styleOverrides: {
			root: withinDialog({
				"&[data-mission-reward-cell]": {
					position: "relative",
					flex: "0 0 auto",
					display: "block",
					width: tokens.list.cellWidth,
					padding: 0,
					borderRadius: 20,
					background: "transparent",
					boxShadow: "0 0 34.74px rgba(0, 0, 0, 0.1411764770746231)",
					overflow: "hidden",
				},
			}),
		},
	},
	MuiPaper: {
		styleOverrides: {
			root: withinDialog({
				"&[data-mission-reward-header]": {
					position: "relative",
					width: tokens.list.cellWidth,
					height: tokens.list.headerHeight,
					borderRadius: "20px 20px 0 0",
					background: "linear-gradient(90deg, #b193cb 0%, #60e4de 100%)",
					boxShadow: "none",
					"& > .MuiTypography-root": {
						...text,
						position: "absolute",
						fontFamily: '"Rodin Pro EB", sans-serif',
					},
					'& > .MuiTypography-root[data-mission-reward-title="class"]': {
						left: 250,
						top: 17,
						width: 230,
						height: 26,
						fontSize: 26,
						lineHeight: "26px",
						textAlign: "center",
					},
					'& > .MuiTypography-root[data-mission-reward-title="total"]': {
						left: 30,
						top: 22,
						width: 670,
						height: 56,
						fontSize: 22,
						lineHeight: 1.2,
					},
				},
				"&[data-mission-reward-body]": {
					boxSizing: "border-box",
					display: "grid",
					gridTemplateColumns: `repeat(5, ${tokens.list.rewardSize}px)`,
					gap: tokens.list.rewardGap,
					width: tokens.list.cellWidth,
					padding: `${tokens.list.bodyPaddingTop}px 0 ${tokens.list.bodyPaddingBottom}px ${tokens.list.bodyPaddingLeft}px`,
					borderRadius: "0 0 20px 20px",
					background: "#fff",
					boxShadow: "none",
				},
			}),
		},
	},
	MuiCssBaseline: {
		styleOverrides: {
			[`${paperSelector} [data-mission-reward-class-icon]`]: {
				position: "absolute",
				left: 24,
				top: 13.67,
				width: 64,
				height: 64,
				borderRadius: "50%",
				background: `${musicSelectMissionImages.classMission} center / 60px 60px no-repeat ${tokens.colors.classIconBackground}`,
			},
			[`${paperSelector} [data-mission-reward-cleared]`]: {
				position: "absolute",
				zIndex: 2,
				left: 0,
				right: 0,
				top: tokens.list.headerHeight,
				bottom: 0,
				borderRadius: "0 0 20px 20px",
				background: `${images.missionAchieve} center / 140px 101px no-repeat rgba(0, 0, 0, 0.6)`,
			},
		},
	},
};
