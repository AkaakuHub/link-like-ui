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

export function RhythmGameGrandPrixResetPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>グランプリPt.リセットを開く</Button>
			<Dialog
				fullWidth
				maxWidth="lg"
				onClose={() => setOpen(false)}
				open={open}
				scroll="paper"
			>
				<IconButton aria-label="閉じる" onClick={() => setOpen(false)} />
				<DialogTitle>リセット</DialogTitle>
				<DialogContent>
					<Typography>
						{
							"リセットを行うことで各ステージのグランプリPt.をリセットし、編成を変更することができます。\r\nトータルグランプリPt.およびランキングはリセットされません。\r\n\r\n3ステージの合計グランプリPt.が現在のトータルグランプリPt.を超えた場合、トータルグランプリPt.が更新されます。"
						}
					</Typography>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>閉じる</Button>
					<Button onClick={() => setOpen(false)}>リセット</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
