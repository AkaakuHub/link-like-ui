import { Avatar, Box, Button, CardMedia, Dialog, DialogContent, Typography } from "@mui/material";
import { useState } from "react";
import {
	createEvolutionParticles,
	evolutionParticleSystems,
} from "../../../src/theme/rhythmGameGrowEvolutionAnimationParticles";

type PreviewState =
	| "stillWithChange"
	| "stillWithoutChange"
	| "inToLoopMovie"
	| "loopMovie"
	| "rotationCover"
	| null;

const previewButtons: readonly [Exclude<PreviewState, null>, string][] = [
	["stillWithChange", "特訓演出の絵柄変更を開く"],
	["stillWithoutChange", "特訓演出の絵柄維持を開く"],
	["inToLoopMovie", "特訓演出の導入動画を開く"],
	["loopMovie", "特訓演出のloop動画を開く"],
	["rotationCover", "特訓演出の画面回転coverを開く"],
];

function SkipButton({ onClick }: { onClick: () => void }) {
	return (
		<Button aria-label="特訓演出Skip" onClick={onClick}>
			<Box aria-label="特訓演出Skip color">
				<Box aria-label="特訓演出Skip shine" />
				<Box aria-label="特訓演出Skip dot" />
			</Box>
			<Avatar aria-label="特訓演出Skip icon" variant="square" />
			<Typography aria-label="特訓演出Skip text">Skip</Typography>
		</Button>
	);
}

function ParticleSystem({
	name,
	system,
}: {
	name: string;
	system: Parameters<typeof createEvolutionParticles>[0];
}) {
	return (
		<Box aria-label="特訓演出particle system" data-particle-system={name}>
			{createEvolutionParticles(system).map((particle, index) => (
				<Box
					aria-label="特訓演出particle"
					key={`${name}-${index}`}
					sx={{
						"--particle-start-x": `${particle.startX}px`,
						"--particle-start-y": `${particle.startY}px`,
						"--particle-end-x": `${particle.endX}px`,
						"--particle-end-y": `${particle.endY}px`,
						"--particle-size": `${particle.size}px`,
					}}
				/>
			))}
		</Box>
	);
}

function StillWithChangeAnimation() {
	return (
		<Box aria-label="特訓静止画演出">
			<Box aria-label="特訓演出変更後">
				<CardMedia aria-label="特訓演出変更後card" component="div" />
				<Box aria-label="特訓演出overlay" data-color="white" data-layer="after" />
				<Box aria-label="特訓演出overlay" data-color="black" data-layer="after" />
				<Box aria-label="特訓演出sphere" data-effect="result-one" />
				<Box aria-label="特訓演出sphere" data-effect="result-two" />
				<ParticleSystem name="starOne" system={evolutionParticleSystems.starOne} />
				<ParticleSystem name="starTwo" system={evolutionParticleSystems.starTwo} />
			</Box>
			<Box aria-label="特訓演出変更前">
				<CardMedia aria-label="特訓演出変更前card" component="div" />
				<Box aria-label="特訓演出overlay" data-color="white" data-layer="before" />
				<Box aria-label="特訓演出overlay" data-color="black" data-layer="before" />
			</Box>
			<Box aria-label="特訓演出導入effect">
				<Box aria-label="特訓演出sphere" data-effect="beginning" />
				<Box aria-label="特訓演出sphere" data-effect="beginning-soft" />
				<ParticleSystem name="introOne" system={evolutionParticleSystems.introOne} />
				<ParticleSystem name="introTwo" system={evolutionParticleSystems.introTwo} />
			</Box>
			<ParticleSystem name="result" system={evolutionParticleSystems.result} />
			<ParticleSystem name="resultLoop" system={evolutionParticleSystems.resultLoop} />
		</Box>
	);
}

export function RhythmGameGrowEvolutionAnimationPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const isMovie = previewState === "inToLoopMovie" || previewState === "loopMovie";

	return (
		<>
			<Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
				{previewButtons.map(([state, label]) => (
					<Button key={state} onClick={() => setPreviewState(state)}>
						{label}
					</Button>
				))}
			</Box>
			<Dialog maxWidth="md" onClose={close} open={previewState !== null} scroll="paper">
				<DialogContent>
					<Box aria-label="特訓演出Canvas" data-animation-type={previewState ?? undefined}>
						<Box aria-label="特訓演出Player">
							{previewState === "stillWithChange" && <StillWithChangeAnimation />}
							{previewState === "stillWithoutChange" && (
								<CardMedia aria-label="特訓演出card" component="div" />
							)}
							{isMovie && <Box aria-label="特訓演出Movie" data-movie-ratio="ur" />}
						</Box>
						<SkipButton onClick={close} />
						{previewState === "rotationCover" && <Box aria-label="特訓演出回転cover" />}
					</Box>
				</DialogContent>
			</Dialog>
		</>
	);
}
