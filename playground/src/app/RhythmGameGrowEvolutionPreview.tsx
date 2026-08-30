import {
	Avatar,
	Badge,
	Button,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Divider,
	IconButton,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

type PreviewState =
	| "insufficient"
	| "noAttention"
	| "noMessage"
	| "noSkillAp"
	| "normal"
	| "twoRows"
	| null;

const previewButtons = [
	["normal", "特訓を開く"],
	["noSkillAp", "特訓のスキルAP変更なしを開く"],
	["noMessage", "特訓の解放内容なしを開く"],
	["noAttention", "特訓の縦画面注意なしを開く"],
	["insufficient", "特訓の素材不足を開く"],
	["twoRows", "特訓の素材2行を開く"],
] as const satisfies readonly (readonly [Exclude<PreviewState, null>, string])[];

function EvolutionParameter({
	after,
	before,
	label,
}: {
	after: number;
	before: number;
	label: string;
}) {
	return (
		<Stack aria-label={label} direction="row">
			<Chip label={label} />
			<Typography>{before}</Typography>
			<Avatar aria-label="特訓変更後へ" variant="square" />
			<Typography>{after}</Typography>
		</Stack>
	);
}

function EvolutionResources({ count }: { count: number }) {
	return (
		<Stack aria-label="特訓必要素材">
			<Chip label="必要素材" />
			<Stack aria-label="特訓素材一覧">
				{Array.from({ length: count }, (_, index) => (
					<Badge
						badgeContent={`${index === 0 ? 50 : 10}/${index === 0 ? 30 : 5}`}
						color="secondary"
						key={index}
						overlap="rectangular"
					>
						<Avatar variant="square" />
					</Badge>
				))}
			</Stack>
		</Stack>
	);
}

export function RhythmGameGrowEvolutionPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const skillApVisible = previewState !== "noSkillAp";
	const messageVisible = previewState !== "noMessage";
	const attentionVisible = previewState !== "noAttention";
	const insufficient = previewState === "insufficient";
	const resourceCount = previewState === "twoRows" ? 6 : 3;

	return (
		<>
			<Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }} useFlexGap>
				{previewButtons.map(([state, label]) => (
					<Button key={state} onClick={() => setPreviewState(state)}>
						{label}
					</Button>
				))}
			</Stack>
			<Dialog
				maxWidth="md"
				onClose={close}
				open={previewState !== null}
				scroll="paper"
			>
				<DialogTitle>特訓</DialogTitle>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogContent>
					<Stack aria-label="特訓パラメータ">
						<EvolutionParameter after={11} before={10} label="スタイルLv上限" />
						{skillApVisible && (
							<EvolutionParameter after={12} before={10} label="スキルAP" />
						)}
					</Stack>
					{messageVisible && (
						<Stack aria-label="特訓解放内容" direction="row">
							<Avatar aria-label="特訓解放marker" variant="square" />
							<Typography>
								カードイラスト解放・ボイスメッセージ解放
							</Typography>
						</Stack>
					)}
					<EvolutionResources count={resourceCount} />
					<Divider />
					{attentionVisible && (
						<Stack aria-label="特訓縦画面注意" direction="row">
							<Avatar aria-label="特訓注意marker" />
							<Typography>特訓を開始すると縦画面に切り替わります</Typography>
							<Avatar aria-label="縦画面切替" variant="square" />
						</Stack>
					)}
				</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={close}>
						キャンセル
					</Button>
					<Button
						color={insufficient ? "error" : "primary"}
						disabled={insufficient}
						onClick={close}
					>
						特訓
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
