import {
	Button,
	ButtonGroup,
	Card,
	CircularProgress,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	List,
	ListItem,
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
					<Card>
						<Typography>298</Typography>
						<Typography>298</Typography>
						<Typography>×1.00</Typography>
					</Card>
					<List>
						<ListItem>
							<CircularProgress aria-label="メンタル" value={100} />
							<Typography>298</Typography>
							<Typography>298</Typography>
						</ListItem>
						<ListItem>
							<CircularProgress aria-label="ボルテージ" value={70} />
							<Typography>10</Typography>
						</ListItem>
						<ListItem>
							<CircularProgress aria-label="AP第1層" value={100} />
							<CircularProgress aria-label="AP第2層" value={20} />
							<Typography>12</Typography>
						</ListItem>
					</List>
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
