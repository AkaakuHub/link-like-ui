import {
	Button,
	ButtonGroup,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	ThemeProvider,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { questLiveMenuTheme } from "../../../src";

export function QuestLiveMenuPreview() {
	const [open, setOpen] = useState(false);

	return (
		<ThemeProvider theme={questLiveMenuTheme}>
			<Button onClick={() => setOpen(true)}>一時停止メニューを開く</Button>
			<Dialog onClose={() => setOpen(false)} open={open}>
				<DialogTitle>一時停止</DialogTitle>
				<DialogContent>
					<ButtonGroup>
						<Button size="small">カード確認</Button>
						<Button size="small">詳細・ヒント</Button>
					</ButtonGroup>
					<Button size="small">設定</Button>
					<Typography>現在の挑戦：1回目</Typography>
				</DialogContent>
				<DialogActions>
					<Button>リトライ</Button>
					<Button color="error">リタイア</Button>
					<Button color="secondary" onClick={() => setOpen(false)}>
						ライブに戻る
					</Button>
				</DialogActions>
			</Dialog>
		</ThemeProvider>
	);
}
