import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Typography,
} from "@mui/material";
import { useState } from "react";

type RankingState = "circle" | "personal" | "locked" | null;

const personalRows = [
	["ランキングスコア", "123,456,789"],
	["全体ランキング", "1,234位"],
] as const;
const circleRows = [
	["ランキングスコア", "987,654,321"],
	["全体ランキング", "123位"],
	["サークル内ランキング", "4位"],
] as const;

function RankingSection({
	title,
	section,
	rows,
}: {
	title: string;
	section: "circle" | "personal";
	rows: readonly (readonly [string, string])[];
}) {
	return (
		<Box data-ranking-section={section}>
			<Box data-ranking-heading="true">
				<Typography data-ranking-heading-label="true">{title}</Typography>
			</Box>
			{rows.map(([label, value], index) => (
				<Box data-ranking-row="true" data-ranking-row-index={index} key={label}>
					<Typography data-ranking-label="true">{label}</Typography>
					<Typography data-ranking-value="true">{value}</Typography>
				</Box>
			))}
		</Box>
	);
}

export function RhythmGameGrandPrixRankingPreview() {
	const [state, setState] = useState<RankingState>(null);
	const close = () => setState(null);
	const hasCircle = state === "circle" || state === "locked";

	return (
		<>
			<Button onClick={() => setState("circle")}>ライブグランプリ成績を開く</Button>
			<Button onClick={() => setState("personal")}>個人成績のみを開く</Button>
			<Button onClick={() => setState("locked")}>ランキング未確定を開く</Button>
			<Dialog maxWidth="sm" onClose={close} open={state !== null} scroll="paper">
				<DialogTitle aria-label="ライブグランプリ成績title">
					ライブグランプリ成績
				</DialogTitle>
				<IconButton aria-label="ライブグランプリ成績を閉じる" onClick={close} />
				<DialogContent>
					<Box data-ranking-section="name">
						<Typography data-ranking-name="true">
							{hasCircle ? "サークル名" : "ユーザー名"}
						</Typography>
					</Box>
					{hasCircle && (
						<RankingSection title="サークル成績" section="circle" rows={circleRows} />
					)}
					<RankingSection title="個人成績" section="personal" rows={personalRows} />
				</DialogContent>
				<DialogActions>
					<Button onClick={close}>閉じる</Button>
					<Button onClick={close}>ランキング</Button>
					{state === "locked" && <Box aria-label="ライブグランプリランキングlock" />}
				</DialogActions>
			</Dialog>
		</>
	);
}
