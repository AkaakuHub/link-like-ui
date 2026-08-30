import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Typography,
} from "@mui/material";
import { useState } from "react";

const description = `[スクールアイドルショウ]では、楽曲マスタリーLv.1ごとに楽曲プレイ時の獲得スコアが1%増加します。

楽曲マスタリーLv.は[スクールアイドルステージ] > [ラーニングライブ]をクリア、または、スクールアイドルショウでプレイPt.を消費して楽曲をクリアすることで楽曲習得度を獲得し、楽曲の習得度が貯まると楽曲のマスタリーLv.が増加します。

楽曲マスタリーLv.は[スクールアイドルステージ] > [ラーニングライブ]で習得したものと共通となります。`;

export function MusicSelectMasteryDescriptionPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>楽曲マスタリー説明を開く</Button>
			<Dialog onClose={() => setOpen(false)} open={open}>
				<IconButton
					aria-label="楽曲マスタリー説明を閉じる"
					onClick={() => setOpen(false)}
				/>
				<DialogTitle>楽曲マスタリーLv.について</DialogTitle>
				<DialogContent aria-label="楽曲マスタリーLv.について">
					<Typography data-mastery-description="true">
						{description}
					</Typography>
				</DialogContent>
				<DialogActions>
					<Button
						aria-label="楽曲マスタリー説明を閉じる"
						onClick={() => setOpen(false)}
					>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
