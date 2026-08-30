import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	createDialogOpacityKeyframes,
	createDialogScaleKeyframes,
} from "../dialogAnimation";
import { questLiveMenuTokens } from "../questLiveMenuTokens";
import { rhythmGameAutoConfigTokens } from "../rhythmGameAutoConfigTokens";
import { rhythmGameConsumePointTokens } from "../rhythmGameConsumePointTokens";
import { rhythmGameGrandPrixCardUsageTokens } from "../rhythmGameGrandPrixCardUsageTokens";
import { rhythmGameGrandPrixResetTokens } from "../rhythmGameGrandPrixResetTokens";
import { rhythmGameGrandPrixSafetyTokens } from "../rhythmGameGrandPrixSafetyTokens";
import { rhythmGameGrowEvolutionAnimationTokens } from "../rhythmGameGrowEvolutionAnimationTokens";
import { rhythmGameGrowEvolutionResultTokens } from "../rhythmGameGrowEvolutionResultTokens";
import { rhythmGameGrowEvolutionTokens } from "../rhythmGameGrowEvolutionTokens";
import { rhythmGameGrowLimitBreakTokens } from "../rhythmGameGrowLimitBreakTokens";
import { rhythmGameGrowSkillLevelTokens } from "../rhythmGameGrowSkillLevelTokens";
import { rhythmGameGrowSkipConfirmTokens } from "../rhythmGameGrowSkipConfirmTokens";
import { rhythmGameGrowStyleLevelTokens } from "../rhythmGameGrowStyleLevelTokens";
import { rhythmGameHintTokens } from "../rhythmGameHintTokens";
import { rhythmGameItemDescriptionTokens } from "../rhythmGameItemDescriptionTokens";
import { rhythmGameOptionTokens } from "../rhythmGameOptionTokens";
import { rhythmGamePauseTokens } from "../rhythmGamePauseTokens";
import { rhythmGamePlayerRateTokens } from "../rhythmGamePlayerRateTokens";
import { rhythmGameReceiveItemTokens } from "../rhythmGameReceiveItemTokens";
import { rhythmGameStaminaListTokens } from "../rhythmGameStaminaListTokens";
import { rhythmGameStaminaSiscaTokens } from "../rhythmGameStaminaSiscaTokens";
import { rhythmGameTextPopupTokens } from "../rhythmGameTextPopupTokens";
import { rhythmGameWebViewTokens } from "../rhythmGameWebViewTokens";
import { soundSettingsTokens } from "../soundSettingsTokens";
import { linkLikeTokens } from "../tokens";

const dialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	linkLikeTokens.popup.scaleOpenSeconds,
	linkLikeTokens.popup.initialScale,
);
const dialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	linkLikeTokens.popup.scaleCloseSeconds,
	linkLikeTokens.popup.initialScale,
);
const dialogFadeOpenKeyframes = createDialogOpacityKeyframes(
	"open",
	linkLikeTokens.popup.fadeOpenSeconds,
);
const dialogFadeCloseKeyframes = createDialogOpacityKeyframes(
	"close",
	linkLikeTokens.popup.fadeCloseSeconds,
);
const backdropFadeOpenKeyframes = createDialogOpacityKeyframes(
	"open",
	linkLikeTokens.popup.fadeOpenSeconds,
	"out",
);
const backdropFadeCloseKeyframes = createDialogOpacityKeyframes(
	"close",
	linkLikeTokens.popup.fadeCloseSeconds,
	"out",
);
const rhythmDialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	rhythmGameOptionTokens.popup.scaleOpenSeconds,
	rhythmGameOptionTokens.popup.initialScale,
);
const rhythmDialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	rhythmGameOptionTokens.popup.scaleCloseSeconds,
	rhythmGameOptionTokens.popup.initialScale,
);
const rhythmDialogFadeOpenKeyframes = createDialogOpacityKeyframes(
	"open",
	rhythmGameOptionTokens.popup.fadeOpenSeconds,
);
const rhythmDialogFadeCloseKeyframes = createDialogOpacityKeyframes(
	"close",
	rhythmGameOptionTokens.popup.fadeCloseSeconds,
);
const rhythmPauseDialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	rhythmGamePauseTokens.animation.scaleOpenSeconds,
	rhythmGamePauseTokens.animation.initialScale,
);
const rhythmPauseDialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	rhythmGamePauseTokens.animation.scaleCloseSeconds,
	rhythmGamePauseTokens.animation.initialScale,
);
const rhythmAutoConfigDialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	rhythmGameAutoConfigTokens.animation.scaleOpenSeconds,
	rhythmGameAutoConfigTokens.animation.initialScale,
);
const rhythmAutoConfigDialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	rhythmGameAutoConfigTokens.animation.scaleCloseSeconds,
	rhythmGameAutoConfigTokens.animation.initialScale,
);
const rhythmStaminaSiscaDialogOpenKeyframes = createDialogScaleKeyframes(
	"open",
	rhythmGameStaminaSiscaTokens.animation.scaleOpenSeconds,
	rhythmGameStaminaSiscaTokens.animation.initialScale,
);
const rhythmStaminaSiscaDialogCloseKeyframes = createDialogScaleKeyframes(
	"close",
	rhythmGameStaminaSiscaTokens.animation.scaleCloseSeconds,
	rhythmGameStaminaSiscaTokens.animation.initialScale,
);

type DialogPaperBackground = {
	borderWidth: number | string;
	image: string;
	slice: number | string;
};

function createDialogPaperStyle(
	open: boolean,
	background: DialogPaperBackground = {
		borderWidth: `${linkLikeTokens.popup.backgroundBorderTop} 0 ${linkLikeTokens.popup.backgroundBorderBottom}`,
		image: linkLikeTokens.popup.backgroundImage,
		slice: linkLikeTokens.popup.backgroundSlice,
	},
): CSSObject {
	return {
		isolation: "isolate",
		position: "relative",
		width: linkLikeTokens.popup.width,
		maxWidth: `calc(100% - ${linkLikeTokens.popup.viewportGap})`,
		margin: 0,
		paddingTop: linkLikeTokens.popup.layoutTopPadding,
		rowGap: linkLikeTokens.popup.layoutGap,
		borderRadius: 0,
		background: "transparent",
		boxShadow: "none",
		overflow: "visible",
		"&::before": {
			content: '""',
			position: "absolute",
			zIndex: -1,
			inset: 0,
			borderStyle: "solid",
			borderColor: "transparent",
			borderWidth: background.borderWidth,
			borderImageSource: background.image,
			borderImageSlice: background.slice,
			borderImageRepeat: "stretch",
			borderImageWidth: 1,
			pointerEvents: "none",
		},
		animation: `${open ? "linkLikeDialogOpen" : "linkLikeDialogClose"} ${
			(open
				? linkLikeTokens.popup.scaleOpenSeconds
				: linkLikeTokens.popup.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes linkLikeDialogOpen": dialogOpenKeyframes,
		"@keyframes linkLikeDialogClose": dialogCloseKeyframes,
	};
}

function createDialogContainerStyle(open: boolean): CSSObject {
	return {
		animation: `${open ? "linkLikeDialogFadeOpen" : "linkLikeDialogFadeClose"} ${
			(open
				? linkLikeTokens.popup.fadeOpenSeconds
				: linkLikeTokens.popup.fadeCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes linkLikeDialogFadeOpen": dialogFadeOpenKeyframes,
		"@keyframes linkLikeDialogFadeClose": dialogFadeCloseKeyframes,
	};
}

function createRhythmGameOptionContainerStyle(open: boolean): CSSObject {
	return {
		alignItems: "center",
		justifyContent: "center",
		animation: `${open ? "rhythmGameOptionDialogFadeOpen" : "rhythmGameOptionDialogFadeClose"} ${
			(open
				? rhythmGameOptionTokens.popup.fadeOpenSeconds
				: rhythmGameOptionTokens.popup.fadeCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogFadeOpen": rhythmDialogFadeOpenKeyframes,
		"@keyframes rhythmGameOptionDialogFadeClose":
			rhythmDialogFadeCloseKeyframes,
	};
}

function createRhythmGameOptionPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameOptionTokens;
	return {
		width: `min(${tokens.popup.width}px, calc(100vw - 16px), calc((100vh - 16px) * ${tokens.popup.width} / ${tokens.popup.height}))`,
		height: "auto",
		aspectRatio: `${tokens.popup.width} / ${tokens.popup.height}`,
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
			(open ? tokens.popup.scaleOpenSeconds : tokens.popup.scaleCloseSeconds) *
			1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogOpen": rhythmDialogOpenKeyframes,
		"@keyframes rhythmGameOptionDialogClose": rhythmDialogCloseKeyframes,
		"&::before": {
			display: "none",
		},
	};
}

function createRhythmGameGrandPrixCardUsagePaperStyle(
	open: boolean,
): CSSObject {
	const tokens = rhythmGameGrandPrixCardUsageTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `${tokens.popup.width}px !important`,
		minWidth: tokens.popup.width,
		height: `${tokens.popup.height}px`,
		aspectRatio: "auto",
		maxWidth: "none !important",
		maxHeight: "none !important",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		scale: `min(calc((100vw - 64px) / ${tokens.popup.width}px), calc((100vh - 64px) / ${tokens.popup.height}px), 1)`,
		animation: `${open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
			(open
				? rhythmGameOptionTokens.popup.scaleOpenSeconds
				: rhythmGameOptionTokens.popup.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogOpen": rhythmDialogOpenKeyframes,
		"@keyframes rhythmGameOptionDialogClose": rhythmDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGamePlayerRatePaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGamePlayerRateTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `${tokens.popup.width}px !important`,
		minWidth: tokens.popup.width,
		height: `${tokens.popup.height}px`,
		maxWidth: "none !important",
		maxHeight: "none !important",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		zoom: `min(calc((100vw - 16px) / ${tokens.popup.width}px), calc((100vh - 16px) / ${tokens.popup.height}px), 1)`,
		animation: `${open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
			(open
				? rhythmGameOptionTokens.popup.scaleOpenSeconds
				: rhythmGameOptionTokens.popup.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogOpen": rhythmDialogOpenKeyframes,
		"@keyframes rhythmGameOptionDialogClose": rhythmDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameHintPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameHintTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `${tokens.popup.width}px !important`,
		minWidth: tokens.popup.width,
		height: `${tokens.popup.height}px`,
		maxWidth: "none !important",
		maxHeight: "none !important",
		margin: 0,
		padding: 0,
		background: "transparent",
		boxShadow: "none",
		overflow: "visible",
		zoom: `min(calc((100vw - 16px) / ${tokens.popup.width}px), calc((100vh - 16px) / ${tokens.popup.height}px), 1)`,
		animation: `${open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
			(open
				? rhythmGameOptionTokens.popup.scaleOpenSeconds
				: rhythmGameOptionTokens.popup.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogOpen": rhythmDialogOpenKeyframes,
		"@keyframes rhythmGameOptionDialogClose": rhythmDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameTextPopupPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameTextPopupTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `${tokens.popup.width}px !important`,
		minWidth: tokens.popup.width,
		minHeight: tokens.popup.minimumHeight,
		maxWidth: "none !important",
		maxHeight: "none !important",
		margin: 0,
		padding: `${tokens.layout.paddingTop}px 0 0`,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "visible",
		zoom: `min(calc((100vw - 16px) / ${tokens.popup.width}px), calc((100vh - 16px) / ${tokens.popup.minimumHeight}px), 1)`,
		animation: `${open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
			(open
				? rhythmGameOptionTokens.popup.scaleOpenSeconds
				: rhythmGameOptionTokens.popup.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogOpen": rhythmDialogOpenKeyframes,
		"@keyframes rhythmGameOptionDialogClose": rhythmDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameWebViewPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameWebViewTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `${tokens.popup.width}px !important`,
		minWidth: tokens.popup.width,
		height: `${tokens.popup.height}px !important`,
		minHeight: tokens.popup.height,
		maxWidth: "none !important",
		maxHeight: "none !important",
		margin: 0,
		padding: 0,
		border: 0,
		borderRadius: 0,
		background: "transparent",
		boxShadow: "none",
		overflow: "hidden",
		zoom: `min(calc((100vw - 16px) / ${tokens.popup.width}px), calc((100vh - 16px) / ${tokens.popup.height}px), 1)`,
		animation: `${open ? "rhythmGameOptionDialogOpen" : "rhythmGameOptionDialogClose"} ${
			(open
				? rhythmGameOptionTokens.popup.scaleOpenSeconds
				: rhythmGameOptionTokens.popup.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGameOptionDialogOpen": rhythmDialogOpenKeyframes,
		"@keyframes rhythmGameOptionDialogClose": rhythmDialogCloseKeyframes,
		"&::before": {
			content: '""',
			position: "absolute",
			inset: 0,
			boxSizing: "border-box",
			borderStyle: "solid",
			borderWidth: `${linkLikeTokens.popup.backgroundBorderTop} 0 ${linkLikeTokens.popup.backgroundBorderBottom}`,
			borderImageSource: linkLikeTokens.popup.backgroundImage,
			borderImageSlice: linkLikeTokens.popup.backgroundSlice,
			borderImageRepeat: "stretch",
			pointerEvents: "none",
		},
	};
}

function createRhythmGamePausePaperStyle(
	open: boolean,
	autoConfirmation: boolean,
): CSSObject {
	const confirmation = autoConfirmation
		? rhythmGamePauseTokens.autoConfirmation
		: rhythmGamePauseTokens.backConfirmation;
	const select = rhythmGamePauseTokens.select;
	const animation = rhythmGamePauseTokens.animation;
	return {
		isolation: "isolate",
		position: "relative",
		width: `min(${confirmation.width}px, calc(100vw - 16px), calc((100vh - 16px) * ${confirmation.width} / ${confirmation.height}))`,
		height: "auto",
		aspectRatio: `${confirmation.width} / ${confirmation.height}`,
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: rhythmGamePauseTokens.background.borderRadius,
		background: rhythmGamePauseTokens.background.color,
		boxShadow: rhythmGamePauseTokens.background.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmGamePauseDialogOpen" : "rhythmGamePauseDialogClose"} ${
			(open ? animation.scaleOpenSeconds : animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmGamePauseDialogOpen": rhythmPauseDialogOpenKeyframes,
		"@keyframes rhythmGamePauseDialogClose": rhythmPauseDialogCloseKeyframes,
		"&::before": {
			display: "none",
		},
		"&:has(.MuiDialogActions-root > .MuiButton-root:nth-of-type(3))": {
			width: `min(${select.width}px, calc(100vw - 16px), calc((100vh - 16px) * ${select.width} / ${select.height}))`,
			aspectRatio: `${select.width} / ${select.height}`,
		},
	};
}

function createRhythmGameAutoConfigPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameAutoConfigTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `min(${tokens.popup.width}px, 100vw, calc(100vh * ${tokens.popup.width} / ${tokens.popup.height}))`,
		height: "auto",
		aspectRatio: `${tokens.popup.width} / ${tokens.popup.height}`,
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmAutoConfigDialogOpen" : "rhythmAutoConfigDialogClose"} ${
			(open
				? tokens.animation.scaleOpenSeconds
				: tokens.animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmAutoConfigDialogOpen":
			rhythmAutoConfigDialogOpenKeyframes,
		"@keyframes rhythmAutoConfigDialogClose":
			rhythmAutoConfigDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameStaminaPaperStyle(
	open: boolean,
	height: number,
): CSSObject {
	const tokens = rhythmGameStaminaSiscaTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `min(${tokens.popup.width}px, calc(100vw - 16px), calc((100vh - 16px) * ${tokens.popup.width} / ${height}))`,
		height: "auto",
		aspectRatio: `${tokens.popup.width} / ${height}`,
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmStaminaSiscaDialogOpen" : "rhythmStaminaSiscaDialogClose"} ${
			(open
				? tokens.animation.scaleOpenSeconds
				: tokens.animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmStaminaSiscaDialogOpen":
			rhythmStaminaSiscaDialogOpenKeyframes,
		"@keyframes rhythmStaminaSiscaDialogClose":
			rhythmStaminaSiscaDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameGrowSkillLevelPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameGrowSkillLevelTokens;
	return {
		isolation: "isolate",
		position: "relative",
		width: `min(${tokens.popup.width}px, calc(100vw - 16px), calc((100vh - 16px) * ${tokens.popup.width} / ${tokens.popup.height}))`,
		height: "auto",
		aspectRatio: `${tokens.popup.width} / ${tokens.popup.height}`,
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmStaminaSiscaDialogOpen" : "rhythmStaminaSiscaDialogClose"} ${
			(open
				? tokens.animation.scaleOpenSeconds
				: tokens.animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmStaminaSiscaDialogOpen":
			rhythmStaminaSiscaDialogOpenKeyframes,
		"@keyframes rhythmStaminaSiscaDialogClose":
			rhythmStaminaSiscaDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameGrowStyleLevelPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameGrowStyleLevelTokens;
	const animation = rhythmGameGrowSkillLevelTokens.animation;
	return {
		isolation: "isolate",
		position: "relative",
		width: `min(${tokens.popup.width}px, 100vw, calc(100vh * ${tokens.popup.width} / ${tokens.popup.height}))`,
		height: "auto",
		aspectRatio: `${tokens.popup.width} / ${tokens.popup.height}`,
		maxWidth: "none !important",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmStaminaSiscaDialogOpen" : "rhythmStaminaSiscaDialogClose"} ${
			(open ? animation.scaleOpenSeconds : animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmStaminaSiscaDialogOpen":
			rhythmStaminaSiscaDialogOpenKeyframes,
		"@keyframes rhythmStaminaSiscaDialogClose":
			rhythmStaminaSiscaDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameGrowEvolutionPaperStyle(open: boolean): CSSObject {
	const tokens = rhythmGameGrowEvolutionTokens;
	const animation = rhythmGameGrowSkillLevelTokens.animation;
	return {
		isolation: "isolate",
		position: "relative",
		display: "flex",
		flexDirection: "column",
		width: tokens.popup.width,
		height: "auto",
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmStaminaSiscaDialogOpen" : "rhythmStaminaSiscaDialogClose"} ${
			(open ? animation.scaleOpenSeconds : animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmStaminaSiscaDialogOpen":
			rhythmStaminaSiscaDialogOpenKeyframes,
		"@keyframes rhythmStaminaSiscaDialogClose":
			rhythmStaminaSiscaDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameGrowEvolutionResultPaperStyle(
	open: boolean,
): CSSObject {
	const tokens = rhythmGameGrowEvolutionResultTokens;
	const animation = rhythmGameGrowSkillLevelTokens.animation;
	return {
		isolation: "isolate",
		position: "relative",
		display: "flex",
		flexDirection: "column",
		width: tokens.popup.width,
		height: "auto",
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		rowGap: 0,
		borderRadius: tokens.popup.borderRadius,
		background: tokens.popup.background,
		boxShadow: tokens.popup.shadow,
		overflow: "hidden",
		animation: `${open ? "rhythmStaminaSiscaDialogOpen" : "rhythmStaminaSiscaDialogClose"} ${
			(open ? animation.scaleOpenSeconds : animation.scaleCloseSeconds) * 1000
		}ms linear both`,
		"@keyframes rhythmStaminaSiscaDialogOpen":
			rhythmStaminaSiscaDialogOpenKeyframes,
		"@keyframes rhythmStaminaSiscaDialogClose":
			rhythmStaminaSiscaDialogCloseKeyframes,
		"&::before": { display: "none" },
	};
}

function createRhythmGameGrowEvolutionAnimationPaperStyle(): CSSObject {
	const tokens = rhythmGameGrowEvolutionAnimationTokens;
	return {
		boxSizing: "border-box",
		width: tokens.canvas.width,
		height: tokens.canvas.height,
		maxWidth: "none",
		maxHeight: "none",
		margin: 0,
		padding: 0,
		border: 0,
		borderRadius: 0,
		background: tokens.colors.black,
		boxShadow: "none",
		overflow: "hidden",
		animation: "none",
		transform: "none",
		"&::before, &::after": { display: "none" },
	};
}

export const dialogOverrides = {
	MuiBackdrop: {
		styleOverrides: {
			root: ({ ownerState }) => ({
				backgroundColor: `rgb(0 0 0 / ${linkLikeTokens.popup.backdropOpacity})`,
				animation: `${ownerState.open ? "linkLikeBackdropFadeOpen" : "linkLikeBackdropFadeClose"} ${
					(ownerState.open
						? linkLikeTokens.popup.fadeOpenSeconds
						: linkLikeTokens.popup.fadeCloseSeconds) * 1000
				}ms linear both`,
				"@keyframes linkLikeBackdropFadeOpen": backdropFadeOpenKeyframes,
				"@keyframes linkLikeBackdropFadeClose": backdropFadeCloseKeyframes,
			}),
		},
	},
	MuiDialog: {
		defaultProps: {
			transitionDuration: {
				enter: linkLikeTokens.popup.fadeOpenSeconds * 1000,
				exit: linkLikeTokens.popup.fadeCloseSeconds * 1000,
			},
		},
		styleOverrides: {
			container: ({ ownerState }) =>
				ownerState.fullWidth ||
				ownerState.fullScreen ||
				(ownerState.maxWidth === "md" && ownerState.scroll === "body") ||
				(ownerState.maxWidth === "lg" && ownerState.scroll === "body") ||
				(ownerState.maxWidth === "sm" && ownerState.scroll === "body") ||
				ownerState.maxWidth === false ||
				ownerState.maxWidth === "xl" ||
				ownerState.maxWidth === "xs"
					? createRhythmGameOptionContainerStyle(ownerState.open)
					: createDialogContainerStyle(ownerState.open),
			paper: ({ ownerState }) => {
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === "xl" &&
					ownerState.scroll === "body"
				) {
					return createRhythmGameGrowStyleLevelPaperStyle(ownerState.open);
				}
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === "sm" &&
					ownerState.scroll === "paper"
				) {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameGrowLimitBreakTokens.popup.height,
					);
				}
				if (
					ownerState.fullWidth &&
					ownerState.maxWidth === "md" &&
					(ownerState.scroll === "body" || ownerState.scroll === "paper")
				) {
					return createRhythmGameGrowSkillLevelPaperStyle(ownerState.open);
				}
				if (ownerState.fullScreen && ownerState.maxWidth === "lg") {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						ownerState.scroll === "body"
							? rhythmGameGrowSkipConfirmTokens.popup.height
							: rhythmGameReceiveItemTokens.popup.height,
					);
				}
				if (ownerState.fullScreen && ownerState.maxWidth === "md") {
					return createRhythmGameWebViewPaperStyle(ownerState.open);
				}
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === "sm" &&
					ownerState.scroll === "body"
				) {
					return createRhythmGameTextPopupPaperStyle(ownerState.open);
				}
				if (ownerState.fullWidth && ownerState.maxWidth === "xl") {
					return createRhythmGameGrandPrixCardUsagePaperStyle(ownerState.open);
				}
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === "lg" &&
					ownerState.scroll === "body"
				) {
					return createRhythmGameHintPaperStyle(ownerState.open);
				}
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === "md" &&
					ownerState.scroll === "body"
				) {
					return createRhythmGamePlayerRatePaperStyle(ownerState.open);
				}
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === false &&
					ownerState.scroll === "paper"
				) {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameGrandPrixSafetyTokens.popup.height,
					);
				}
				if (
					ownerState.fullWidth &&
					ownerState.maxWidth === "lg" &&
					ownerState.scroll === "paper"
				) {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameGrandPrixResetTokens.popup.height,
					);
				}
				if (
					ownerState.fullWidth &&
					ownerState.maxWidth === "lg" &&
					ownerState.scroll === "body"
				) {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameConsumePointTokens.popup.height,
					);
				}
				if (
					!ownerState.fullWidth &&
					ownerState.maxWidth === false &&
					ownerState.scroll === "body"
				) {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameItemDescriptionTokens.popup.height,
					);
				}
				if (ownerState.fullWidth && ownerState.maxWidth === "md") {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameStaminaListTokens.popup.height,
					);
				}
				if (ownerState.fullWidth && ownerState.maxWidth === "sm") {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						ownerState.scroll === "body"
							? rhythmGameStaminaSiscaTokens.popup.dailyHeight
							: rhythmGameStaminaSiscaTokens.popup.height,
					);
				}
				if (ownerState.fullWidth && ownerState.maxWidth === false) {
					return createRhythmGameStaminaPaperStyle(
						ownerState.open,
						rhythmGameStaminaSiscaTokens.popup.itemHeight,
					);
				}
				if (ownerState.fullScreen) {
					return createRhythmGameAutoConfigPaperStyle(ownerState.open);
				}
				if (ownerState.maxWidth === "xs") {
					return createRhythmGamePausePaperStyle(
						ownerState.open,
						ownerState.scroll === "body",
					);
				}
				if (ownerState.maxWidth === "xl") {
					return createRhythmGameOptionPaperStyle(ownerState.open);
				}
				if (ownerState.maxWidth === "lg") {
					return {
						...createDialogPaperStyle(ownerState.open, {
							borderWidth: questLiveMenuTokens.dialog.backgroundBorderWidth,
							image: questLiveMenuTokens.dialog.backgroundImage,
							slice: questLiveMenuTokens.dialog.backgroundSlice,
						}),
						width: questLiveMenuTokens.dialog.width,
						height: questLiveMenuTokens.dialog.height,
						maxWidth: "none",
						maxHeight: "none",
						paddingTop: 0,
						rowGap: 0,
						overflow: "visible",
					};
				}
				const commonStyle = createDialogPaperStyle(ownerState.open);
				const paperStyle =
					ownerState.maxWidth === "md"
						? {
								...commonStyle,
								width: soundSettingsTokens.dialog.width,
								height: soundSettingsTokens.dialog.height,
								maxWidth: "none",
								maxHeight: "none",
								paddingTop: 0,
								rowGap: 0,
								overflow: "visible",
							}
						: commonStyle;
				return {
					...paperStyle,
					'&:has(> .MuiDialogContent-root > [aria-label="特訓パラメータ"])':
						createRhythmGameGrowEvolutionPaperStyle(ownerState.open),
					'&:has(> .MuiDialogContent-root > [aria-label="特訓結果card"])':
						createRhythmGameGrowEvolutionResultPaperStyle(ownerState.open),
					'&:has(> .MuiDialogContent-root > [aria-label="特訓演出Canvas"])':
						createRhythmGameGrowEvolutionAnimationPaperStyle(),
				};
			},
		},
	},
	MuiDialogTitle: {
		styleOverrides: {
			root: {
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				width: linkLikeTokens.popup.titleWidth,
				height: linkLikeTokens.popup.titleHeight,
				marginInline: "auto",
				padding: 0,
				background: "transparent",
				color: linkLikeTokens.color.white,
				fontSize: linkLikeTokens.popup.titleFontSize,
				fontWeight: 500,
				lineHeight: linkLikeTokens.typography.notoSansLineHeight,
			},
		},
	},
	MuiDialogContent: {
		styleOverrides: {
			root: {
				width: linkLikeTokens.popup.contentWidth,
				maxHeight: linkLikeTokens.popup.contentMaxHeight,
				marginInline: "auto",
				padding: 0,
				borderStyle: "solid",
				borderWidth: 0,
				borderImageSource: linkLikeTokens.popup.contentImage,
				borderImageSlice: linkLikeTokens.popup.contentSlice,
				borderImageRepeat: "stretch",
				borderImageWidth: linkLikeTokens.popup.contentBorder,
				background: "transparent",
				fontSize: linkLikeTokens.popup.bodyFontSize,
				color: linkLikeTokens.color.text,
			},
		},
	},
	MuiDialogActions: {
		defaultProps: {
			disableSpacing: true,
		},
		styleOverrides: {
			root: {
				position: "relative",
				left: "50%",
				width: linkLikeTokens.popup.footerWidth,
				height: linkLikeTokens.popup.footerHeight,
				transform: "translateX(-50%)",
				alignItems: "flex-start",
				justifyContent: "center",
				gap: linkLikeTokens.popup.buttonGap,
				padding: 0,
				background: "transparent",
			},
		},
	},
} satisfies Components<Theme>;
