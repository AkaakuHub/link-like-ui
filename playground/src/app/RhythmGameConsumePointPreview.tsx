import {
	Button,
	ButtonGroup,
	Dialog,
	DialogActions,
	DialogContent,
	IconButton,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

export function RhythmGameConsumePointPreview() {
	const [open, setOpen] = useState(false);
	const [rate, setRate] = useState(5);
	const consumePoint = rate * 10;
	const rewardCoefficient = Math.max(1, Math.trunc(consumePoint / 2));

	return (
		<>
			<Button onClick={() => setOpen(true)}>プレイPt.設定を開く</Button>
			<Dialog
				fullWidth
				maxWidth="lg"
				onClose={() => setOpen(false)}
				open={open}
				scroll="body"
			>
				<IconButton aria-label="閉じる" onClick={() => setOpen(false)} />
				<DialogContent>
					<Typography variant="h6">消費するプレイPt.を設定できます。</Typography>
					<Typography variant="subtitle1">
						消費量は0〜100まで設定可能です。
					</Typography>
					<Typography variant="h5">{consumePoint}</Typography>
					<ButtonGroup aria-label="消費するプレイPt.の操作">
						<Button
							aria-label="最小"
							disabled={rate === 0}
							onClick={() => setRate(0)}
						/>
						<Button
							disabled={rate === 0}
							onClick={() => setRate(Math.max(0, rate - 1))}
						>
							-10
						</Button>
						<Button
							disabled={rate === 10}
							onClick={() => setRate(Math.min(10, rate + 1))}
						>
							+10
						</Button>
						<Button
							aria-label="最大"
							disabled={rate === 10}
							onClick={() => setRate(10)}
						/>
					</ButtonGroup>
					<Stack direction="row">
						<Typography>プライズ獲得量</Typography>
						<Typography>{rewardCoefficient}倍</Typography>
					</Stack>
					{rewardCoefficient === 1 && (
						<Typography variant="caption">
							※LIVEをクリア出来なかった場合、一部プライズを獲得できません。
						</Typography>
					)}
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
