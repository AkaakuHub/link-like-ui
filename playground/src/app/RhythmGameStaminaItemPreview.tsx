import {
	Button,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableRow,
	Typography,
} from "@mui/material";
import { useState } from "react";

export function RhythmGameStaminaItemPreview() {
	const [open, setOpen] = useState(false);
	const [healCount, setHealCount] = useState(9);

	return (
		<>
			<Button onClick={() => setOpen(true)}>アイテム回復を開く</Button>
			<Dialog
				fullWidth
				maxWidth={false}
				onClose={() => setOpen(false)}
				open={open}
			>
				<DialogTitle>プレイPt.回復</DialogTitle>
				<IconButton aria-label="閉じる" onClick={() => setOpen(false)} />
				<DialogContent>
					<Typography variant="h6">プレイPt.を回復します。よろしいですか？</Typography>
					<Chip label="回復回数指定" />
					<Stack direction="row">
						<Button aria-label="最小" onClick={() => setHealCount(1)} />
						<Button aria-label="1減らす" onClick={() => setHealCount(Math.max(1, healCount - 1))} />
						<Typography>{healCount}</Typography>
						<Button aria-label="1増やす" onClick={() => setHealCount(healCount + 1)} />
						<Button aria-label="最大" onClick={() => setHealCount(99)} />
					</Stack>
					<Table><TableBody><TableRow><TableCell>プレイPt.</TableCell><TableCell>100</TableCell><TableCell>1000</TableCell></TableRow></TableBody></Table>
				</DialogContent>
				<DialogActions><Button onClick={() => setOpen(false)}>キャンセル</Button><Button onClick={() => setOpen(false)}>OK</Button></DialogActions>
			</Dialog>
		</>
	);
}
