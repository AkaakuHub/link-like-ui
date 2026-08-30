import { Avatar, Box, Button, CardMedia, Dialog, DialogContent, Typography } from "@mui/material";
import { useState } from "react";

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

export function RhythmGameGrowEvolutionAnimationPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const isStill =
		previewState === "stillWithChange" || previewState === "stillWithoutChange";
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
							{isStill && <CardMedia aria-label="特訓演出card" component="div" />}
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
