import {
	Avatar,
	Button,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Divider,
	IconButton,
	ImageList,
	ImageListItem,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

type PreviewState = "normal" | "minimum" | "maximum" | "insufficient" | null;

export function RhythmGameGrowLimitBreakPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const limitBreakCount =
		previewState === "minimum" ? 0 : previewState === "normal" ? 1 : 4;
	const insufficient = previewState === "insufficient";
	const noChange = previewState === "minimum";
	const resourceAmount = previewState === "maximum" ? 300 : 50;
	const cost = noChange ? 0 : limitBreakCount === 4 ? 300 : 50;

	return (
		<>
			<Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }} useFlexGap>
				<Button onClick={() => setPreviewState("normal")}>解放を開く</Button>
				<Button onClick={() => setPreviewState("minimum")}>解放の最小値を開く</Button>
				<Button onClick={() => setPreviewState("maximum")}>解放の最大値を開く</Button>
				<Button onClick={() => setPreviewState("insufficient")}>
					解放の素材不足を開く
				</Button>
			</Stack>
			<Dialog maxWidth="sm" onClose={close} open={previewState !== null} scroll="paper">
				<DialogTitle>解放</DialogTitle>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogContent>
					<Stack aria-label="解放パラメータ" role="group">
						<Stack aria-label="センタースキルLv上限" direction="row">
							<Chip label="センタースキルLv上限" />
							<Typography>10</Typography>
							<Avatar aria-label="変更後へ" variant="square" />
							<Typography>{10 + limitBreakCount}</Typography>
						</Stack>
						<Stack aria-label="スキルLv上限" direction="row">
							<Chip label="スキルLv上限" />
							<Typography>10</Typography>
							<Avatar aria-label="変更後へ" variant="square" />
							<Typography>{10 + limitBreakCount}</Typography>
						</Stack>
					</Stack>
					<Stack aria-label="解放段階指定" role="group">
						<Button aria-label="最小" disabled={limitBreakCount === 0} />
						<Button aria-label="1減らす" disabled={limitBreakCount === 0} />
						<ImageList cols={5}>
							{Array.from({ length: 5 }, (_, index) => (
								<ImageListItem key={index}>
									<Avatar
										aria-label={`解放段階${index + 1}`}
										variant={index <= limitBreakCount ? "rounded" : "square"}
									/>
								</ImageListItem>
							))}
						</ImageList>
						<Button aria-label="1増やす" disabled={limitBreakCount === 4} />
						<Button aria-label="最大" disabled={limitBreakCount === 4} />
					</Stack>
					<Stack aria-label="解放必要素材" role="group">
						<Chip label="必要素材" />
						<Avatar aria-label="解放Pt.アイコン" variant="square" />
						<Typography>解放Pt.</Typography>
						<Typography
							color={insufficient ? "error" : noChange ? "secondary" : "success"}
						>
							{resourceAmount}
						</Typography>
						<Typography>/</Typography>
						<Typography>{cost}</Typography>
					</Stack>
					<Divider />
				</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={close}>キャンセル</Button>
					<Button
						color={insufficient ? "error" : "primary"}
						disabled={insufficient || noChange}
						onClick={close}
					>
						解放
						{insufficient && <Avatar variant="square" />}
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
