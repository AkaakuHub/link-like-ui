import {
	Avatar,
	Button,
	Card,
	CardMedia,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	List,
	ListItem,
	Typography,
} from "@mui/material";
import { useState } from "react";

type LearningMusicState = "enough" | "item-shortage" | "point-shortage" | null;

export function MusicSelectLearningMusicPreview() {
	const [state, setState] = useState<LearningMusicState>(null);
	const currentPoint = state === "enough" ? 85 : 0;

	return (
		<>
			<Button onClick={() => setState("enough")}>楽曲習得を開く</Button>
			<Button onClick={() => setState("point-shortage")}>Pt.不足の楽曲習得を開く</Button>
			<Button onClick={() => setState("item-shortage")}>
				ショップ遷移の楽曲習得を開く
			</Button>
			<Dialog onClose={() => setState(null)} open={state !== null}>
				<DialogContent aria-label="楽曲習得">
					<Typography data-learning-title="true">楽曲習得</Typography>
					<Card data-learning-jacket="true">
						<CardMedia data-learning-jacket-image="true" />
						<Avatar data-learning-music-type="true" />
					</Card>
					<Typography data-learning-music-title="true">
						夏色えがおで1,2,Jump!
					</Typography>
					<Typography data-learning-prompt="true">
						以下の素材を消費して楽曲を習得しますか？
					</Typography>
					<Chip data-learning-material-heading="true" label="必要素材" />
					<List aria-label="楽曲習得の必要素材">
						<ListItem disablePadding>
							<Typography data-learning-material-name="true">
								ミュージックPt.
							</Typography>
							<Avatar data-learning-material-icon="true" />
							<Typography data-learning-current="true">{currentPoint}</Typography>
							<Typography data-learning-separator="true">/</Typography>
							<Typography data-learning-required="true">1</Typography>
						</ListItem>
					</List>
				</DialogContent>
				<DialogActions>
					<Button aria-label="楽曲習得をキャンセル" onClick={() => setState(null)}>
						キャンセル
					</Button>
					<Button
						aria-label="楽曲習得を決定"
						disabled={state === "point-shortage"}
						onClick={() => setState(null)}
					>
						{state === "item-shortage" ? "ショップへ" : "OK"}
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
