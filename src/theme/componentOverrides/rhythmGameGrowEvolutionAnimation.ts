import type { Components, CSSObject, Theme } from "@mui/material/styles";
import {
	createEvolutionStillOpacityKeyframes,
	createEvolutionStillScaleKeyframes,
	evolutionStillCurves,
} from "../rhythmGameGrowEvolutionAnimationCurves";
import {
	rhythmGameGrowEvolutionAnimationButtonDotImage,
	rhythmGameGrowEvolutionAnimationButtonShineImage,
	rhythmGameGrowEvolutionAnimationEffectBaseImage,
	rhythmGameGrowEvolutionAnimationParticleAtlasImage,
	rhythmGameGrowEvolutionAnimationSkipIconImage,
	rhythmGameGrowEvolutionAnimationSphereOneImage,
	rhythmGameGrowEvolutionAnimationSphereTwoImage,
} from "../rhythmGameGrowEvolutionAnimationImages";
import {
	createParticleColorKeyframes,
	evolutionParticleSystems,
} from "../rhythmGameGrowEvolutionAnimationParticles";
import { rhythmGameGrowEvolutionAnimationTokens } from "../rhythmGameGrowEvolutionAnimationTokens";

const tokens = rhythmGameGrowEvolutionAnimationTokens;
const stillAnimation = "5.166666507720947s linear forwards";
const paperSelector =
	'.MuiDialog-paper:has(> .MuiDialogContent-root > [aria-label="特訓演出Canvas"])';
const withinDialog = (style: CSSObject): CSSObject => ({
	[`${paperSelector} &`]: style,
});
const withinContent = (style: CSSObject): CSSObject => ({
	[`${paperSelector} > .MuiDialogContent-root &`]: style,
});

function createParticleSystemStyles(): CSSObject {
	const styles: CSSObject = {
		"@keyframes evolutionParticleVisibility": {
			"0%": { opacity: 1 },
			"99.999%": { opacity: 1 },
			"100%": { opacity: 0 },
		},
		"@keyframes evolutionParticleMotion": {
			from: {
				transform:
					"translate(calc(-50% + var(--particle-start-x)), calc(-50% + var(--particle-start-y)))",
			},
			to: {
				transform:
					"translate(calc(-50% + var(--particle-end-x)), calc(-50% + var(--particle-end-y)))",
			},
		},
	};
	for (const [name, system] of Object.entries(evolutionParticleSystems)) {
		const iterationCount = system.loop ? "infinite" : "1";
		const fillMode = system.loop ? "none" : "forwards";
		styles[
			`& [aria-label="特訓演出particle system"][data-particle-system="${name}"]`
		] = {
			position: "absolute",
			inset: 0,
			opacity: 0,
			pointerEvents: "none",
			animation: `evolutionParticleVisibility ${system.lifetime}s linear ${system.phaseStart}s ${iterationCount}`,
			animationFillMode: fillMode,
			'& > [aria-label="特訓演出particle"]': {
				position: "absolute",
				left: "50%",
				top: "50%",
				width: "var(--particle-size)",
				height: "var(--particle-size)",
				backgroundColor: "transparent",
				maskImage: rhythmGameGrowEvolutionAnimationParticleAtlasImage,
				WebkitMaskImage: rhythmGameGrowEvolutionAnimationParticleAtlasImage,
				maskPosition: `${(system.atlasColumn / 3) * 100}% 0%`,
				WebkitMaskPosition: `${(system.atlasColumn / 3) * 100}% 0%`,
				maskRepeat: "no-repeat",
				WebkitMaskRepeat: "no-repeat",
				maskSize: "400% 200%",
				WebkitMaskSize: "400% 200%",
				mixBlendMode: "screen",
				animation: `evolutionParticleMotion ${system.lifetime}s linear ${system.phaseStart}s ${iterationCount}, evolutionParticleColor${name} ${system.lifetime}s linear ${system.phaseStart}s ${iterationCount}`,
				animationFillMode: fillMode,
			},
		};
		styles[`@keyframes evolutionParticleColor${name}`] =
			createParticleColorKeyframes(system);
	}
	return styles;
}

export const rhythmGameGrowEvolutionAnimationOverrides: Components<Theme> = {
	MuiDialogContent: {
		styleOverrides: {
			root: withinDialog({
				boxSizing: "border-box",
				position: "relative",
				flex: "0 0 auto",
				width: tokens.canvas.width,
				height: tokens.canvas.height,
				maxHeight: "none",
				margin: 0,
				padding: 0,
				background: tokens.colors.black,
				overflow: "hidden",
				'& > [aria-label="特訓演出Canvas"]': {
					position: "relative",
					width: tokens.canvas.width,
					height: tokens.canvas.height,
					background: tokens.colors.black,
					overflow: "hidden",
				},
				'& > [aria-label="特訓演出Canvas"] > [aria-label="特訓演出Player"]': {
					position: "absolute",
					left: "50%",
					top: "50%",
					width: tokens.canvas.playerWidth,
					height: tokens.canvas.playerHeight,
					transform: "translate(-50%, -50%)",
					background: tokens.colors.black,
				},
				'& [aria-label="特訓演出Movie"]': {
					position: "absolute",
					left: "50%",
					top: "50%",
					transform: "translate(-50%, -50%)",
					background: tokens.colors.black,
					'&[data-movie-ratio="ur"]': {
						width: tokens.canvas.width,
						height: tokens.canvas.height,
					},
					'&[data-movie-ratio="dr"]': {
						width: tokens.canvas.height * tokens.movie.drAspectRatio,
						height: tokens.canvas.height,
					},
				},
				'& [aria-label="特訓静止画演出"]': {
					position: "absolute",
					inset: 0,
					overflow: "hidden",
				},
				'& [aria-label="特訓演出変更後"]': {
					position: "absolute",
					zIndex: 1,
					inset: 0,
					transformOrigin: "50% 50%",
					animation: `evolutionAfterCardScale ${stillAnimation}`,
				},
				'& [aria-label="特訓演出変更前"]': {
					position: "absolute",
					zIndex: 2,
					inset: 0,
					animation: `evolutionBeforeCardOpacity ${stillAnimation}`,
				},
				'& [aria-label="特訓演出導入effect"]': {
					position: "absolute",
					zIndex: 3,
					inset: 0,
					pointerEvents: "none",
				},
				'& [aria-label="特訓演出overlay"]': {
					position: "absolute",
					left: 0,
					top: -300,
					width: tokens.canvas.playerWidth,
					height: tokens.canvas.playerHeight + 600,
					background: `${rhythmGameGrowEvolutionAnimationEffectBaseImage} center / 100% 100% no-repeat`,
					opacity: 0,
					pointerEvents: "none",
					'&[data-color="white"][data-layer="before"]': {
						animation: `evolutionBeforeWhiteOpacity ${stillAnimation}`,
					},
					'&[data-color="white"][data-layer="after"]': {
						animation: `evolutionAfterWhiteOpacity ${stillAnimation}`,
					},
					'&[data-color="black"][data-layer="after"]': {
						backgroundColor: tokens.colors.black,
						backgroundBlendMode: "multiply",
						animation: `evolutionAfterBlackOpacity ${stillAnimation}`,
					},
				},
				'& [aria-label="特訓演出sphere"]': {
					position: "absolute",
					left: "50%",
					top: "50%",
					width: 500,
					height: 500,
					marginLeft: -250,
					marginTop: -250,
					background: `${rhythmGameGrowEvolutionAnimationSphereTwoImage} center / 100% 100% no-repeat`,
					transformOrigin: "50% 50%",
					pointerEvents: "none",
					'&[data-effect="beginning"]': {
						animation: `evolutionBeginningSphereScale ${stillAnimation}, evolutionBeginningSphereOpacity ${stillAnimation}`,
					},
					'&[data-effect="beginning-soft"]': {
						width: 700,
						height: 700,
						marginLeft: -350,
						marginTop: -350,
						backgroundImage: rhythmGameGrowEvolutionAnimationSphereOneImage,
						animation: `evolutionBeginningSphereScale ${stillAnimation}, evolutionBeginningSphereOpacity ${stillAnimation}`,
					},
					'&[data-effect="result-one"]': {
						animation: `evolutionResultSphereOneScale ${stillAnimation}, evolutionResultSphereOneOpacity ${stillAnimation}`,
					},
					'&[data-effect="result-two"]': {
						animation: `evolutionResultSphereTwoScale ${stillAnimation}, evolutionResultSphereTwoOpacity ${stillAnimation}`,
					},
				},
				'& > [aria-label="特訓演出Canvas"] > [aria-label="特訓演出回転cover"]':
					{
						position: "absolute",
						zIndex: 4,
						left: "50%",
						top: "50%",
						width: 3080,
						height: 3920,
						transform: "translate(-50%, -50%)",
						background: tokens.colors.black,
					},
				"@keyframes evolutionAfterCardScale":
					createEvolutionStillScaleKeyframes(
						evolutionStillCurves.afterCardScale,
					),
				"@keyframes evolutionBeforeCardOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.beforeCardOpacity,
					),
				"@keyframes evolutionBeforeWhiteOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.beforeWhiteOpacity,
					),
				"@keyframes evolutionAfterWhiteOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.afterWhiteOpacity,
					),
				"@keyframes evolutionAfterBlackOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.afterBlackOpacity,
					),
				"@keyframes evolutionBeginningSphereScale":
					createEvolutionStillScaleKeyframes(
						evolutionStillCurves.beginningSphereScale,
					),
				"@keyframes evolutionBeginningSphereOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.beginningSphereOpacity,
					),
				"@keyframes evolutionResultSphereOneScale":
					createEvolutionStillScaleKeyframes(
						evolutionStillCurves.resultSphereOneScale,
					),
				"@keyframes evolutionResultSphereOneOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.resultSphereOneOpacity,
					),
				"@keyframes evolutionResultSphereTwoScale":
					createEvolutionStillScaleKeyframes(
						evolutionStillCurves.resultSphereTwoScale,
					),
				"@keyframes evolutionResultSphereTwoOpacity":
					createEvolutionStillOpacityKeyframes(
						evolutionStillCurves.resultSphereTwoOpacity,
					),
				...createParticleSystemStyles(),
			}),
		},
	},
	MuiCardMedia: {
		styleOverrides: {
			root: withinContent({
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				background: "#ffffff",
				objectFit: "fill",
			}),
		},
	},
	MuiButton: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="特訓演出Skip"]': {
					boxSizing: "border-box",
					position: "absolute",
					zIndex: 3,
					top: tokens.skip.top,
					right: tokens.skip.right,
					width: tokens.skip.width,
					minWidth: tokens.skip.width,
					height: tokens.skip.height,
					padding: 0,
					border: 0,
					borderRadius: tokens.skip.height / 2,
					background: tokens.colors.buttonOuter,
					boxShadow: "0 0 8.4px rgba(105, 99, 101, 0.6)",
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.skip.fontSize,
					fontWeight: 800,
					lineHeight: 1,
					textTransform: "none",
					overflow: "hidden",
					"&::before": {
						boxSizing: "border-box",
						position: "absolute",
						content: '""',
						inset: tokens.skip.innerInset,
						borderRadius: (tokens.skip.height - tokens.skip.innerInset * 2) / 2,
						background: tokens.colors.buttonInner,
					},
					"&::after": {
						boxSizing: "border-box",
						position: "absolute",
						content: '""',
						display: "none",
					},
					"&:hover": { background: tokens.colors.buttonOuter },
					'& > [aria-label="特訓演出Skip color"]': {
						position: "absolute",
						zIndex: 2,
						inset: tokens.skip.colorInset,
						borderRadius: (tokens.skip.height - tokens.skip.colorInset * 2) / 2,
						background: tokens.colors.buttonColor,
						overflow: "hidden",
					},
					'& [aria-label="特訓演出Skip shine"]': {
						position: "absolute",
						left: tokens.skip.shineLeft,
						top: tokens.skip.shineTop,
						width: tokens.skip.shineWidth,
						height: tokens.skip.shineHeight,
						background: `${rhythmGameGrowEvolutionAnimationButtonShineImage} center / 100% 100% no-repeat`,
						opacity: 0.3490196168422699,
					},
					'& [aria-label="特訓演出Skip dot"]': {
						position: "absolute",
						left: tokens.skip.dotLeft,
						top: tokens.skip.dotTop,
						width: tokens.skip.dotWidth,
						height: tokens.skip.dotHeight,
						background: `${rhythmGameGrowEvolutionAnimationButtonDotImage} center / 100% 100% no-repeat`,
						opacity: 0.2980392277240753,
					},
				},
			}),
		},
	},
	MuiAvatar: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="特訓演出Skip icon"]': {
					position: "absolute",
					zIndex: 4,
					left: tokens.skip.iconLeft,
					top: tokens.skip.iconTop,
					width: tokens.skip.iconWidth,
					height: tokens.skip.iconHeight,
					borderRadius: 0,
					background: `${rhythmGameGrowEvolutionAnimationSkipIconImage} center / 100% 100% no-repeat`,
				},
			}),
		},
	},
	MuiTypography: {
		styleOverrides: {
			root: withinContent({
				'&[aria-label="特訓演出Skip text"]': {
					position: "absolute",
					zIndex: 4,
					left: tokens.skip.textLeft,
					top: tokens.skip.textTop,
					width: tokens.skip.textWidth,
					height: tokens.skip.textHeight,
					margin: 0,
					color: tokens.colors.text,
					fontFamily: '"Rodin Pro EB", sans-serif',
					fontSize: tokens.skip.fontSize,
					fontWeight: 800,
					lineHeight: `${tokens.skip.textHeight}px`,
					textAlign: "center",
					textShadow:
						"-1px -1px 0 #696365, 1px -1px 0 #696365, -1px 1px 0 #696365, 1px 1px 0 #696365",
				},
			}),
		},
	},
};
