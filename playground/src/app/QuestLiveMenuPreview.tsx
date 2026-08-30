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
	Typography,
} from "@mui/material";
import { useState } from "react";

export function QuestLiveMenuPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>一時停止メニューを開く</Button>
			<Dialog maxWidth="lg" onClose={() => setOpen(false)} open={open}>
				<DialogTitle>一時停止</DialogTitle>
				<DialogContent>
					<Card>
						<Typography>298</Typography>
						<Typography>298</Typography>
						<Typography>×1.00</Typography>
					</Card>
					<List disablePadding>
						<ListItem disableGutters disablePadding>
							<CircularProgress aria-label="メンタル" size="100%" value={100} variant="determinate" />
							<Typography>298</Typography>
							<Typography>298</Typography>
						</ListItem>
						<ListItem disableGutters disablePadding>
							<CircularProgress aria-label="ボルテージ" size="100%" value={70} variant="determinate" />
							<Typography>10</Typography>
						</ListItem>
						<ListItem disableGutters disablePadding>
							<CircularProgress aria-label="AP第1層" size="100%" value={100} variant="determinate" />
							<CircularProgress aria-label="AP第2層" size="100%" value={20} variant="determinate" />
							<Typography>12</Typography>
						</ListItem>
					</List>
					<ButtonGroup variant="text">
						<Button size="small">カード確認</Button>
						<Button size="small">詳細・ヒント</Button>
					</ButtonGroup>
					<Button size="small" variant="text">設定</Button>
					<Typography>現在の挑戦：1回目</Typography>
				</DialogContent>
				<DialogActions>
					<Button variant="text">リトライ</Button>
					<Button color="error" variant="text">リタイア</Button>
					<Button color="secondary" onClick={() => setOpen(false)} variant="text">
						ライブに戻る
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
