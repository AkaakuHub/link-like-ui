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

export function RhythmGameGrowSkipConfirmPreview() {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>進化演出スキップ確認を開く</Button>
			<Dialog
				fullScreen
				maxWidth="lg"
				onClose={close}
				open={open}
				scroll="body"
			>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogTitle>確認</DialogTitle>
				<DialogContent>
					<Typography variant="h6">
						ボイスメッセージをスキップしますか？
					</Typography>
					<Typography variant="body1">
						{"ボイスメッセージはコレクションの\nカード演出ボイスからいつでも確認できます。"}
					</Typography>
				</DialogContent>
				<DialogActions disableSpacing>
					<Button color="secondary" onClick={close}>
						キャンセル
					</Button>
					<Button color="primary" onClick={close}>
						スキップ
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
