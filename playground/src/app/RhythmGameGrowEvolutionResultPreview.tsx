import {
	Avatar,
	Button,
	CardMedia,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	IconButton,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

type PreviewState = "normal" | "noSkillAp" | null;

function ResultParameter({
	after,
	before,
	label,
}: {
	after: number;
	before: number;
	label: string;
}) {
	return (
		<Stack aria-label={label} direction="row">
			<Chip label={label} />
			<Typography>{before}</Typography>
			<Avatar aria-label="特訓結果変更後へ" variant="square" />
			<Typography>{after}</Typography>
		</Stack>
	);
}

export function RhythmGameGrowEvolutionResultPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);

	return (
		<>
			<Stack direction="row" spacing={2}>
				<Button onClick={() => setPreviewState("normal")}>特訓結果を開く</Button>
				<Button onClick={() => setPreviewState("noSkillAp")}>
					特訓結果のスキルAP変更なしを開く
				</Button>
			</Stack>
			<Dialog
				maxWidth="md"
				onClose={close}
				open={previewState !== null}
				scroll="paper"
			>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogContent>
					<CardMedia aria-label="特訓結果card" component="div" />
					<Stack aria-label="特訓結果パラメータ">
						<ResultParameter after={11} before={10} label="スタイルLv上限" />
						{previewState !== "noSkillAp" && (
							<ResultParameter after={12} before={10} label="スキルAP" />
						)}
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={close}>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
