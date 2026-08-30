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
	ImageList,
	ImageListItem,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

type PreviewState = "maximum" | "minimum" | "costIncrease" | "insufficient" | null;

const skillName = "スキル名スキル名スキル名スキル名スキル名スキル名";
const skillDescription =
	"スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明";

function SkillState({
	afterLevel,
	costIncrease,
}: {
	afterLevel?: number;
	costIncrease?: boolean;
}) {
	const after = afterLevel !== undefined;
	return (
		<Stack aria-label={after ? "強化後" : "強化前"} role="group">
			<Typography variant="h6">{after ? "スキル名" : skillName}</Typography>
			<Typography>{skillDescription}</Typography>
			<Stack aria-label="スキルレベル" direction="row">
				<Typography>Lv</Typography>
				<Typography>{afterLevel ?? 2}</Typography>
			</Stack>
			<Chip
				color={costIncrease ? "error" : "default"}
				label={
					<>
						<span>AP</span>
						<span>{costIncrease ? 11 : 10}</span>
					</>
				}
			/>
		</Stack>
	);
}

export function RhythmGameGrowSkillLevelPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const selectedLevel = previewState === "minimum" ? 2 : previewState === "costIncrease" ? 3 : 10;

	return (
		<>
			<Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }} useFlexGap>
				<Button onClick={() => setPreviewState("maximum")}>スキル強化を開く</Button>
				<Button onClick={() => setPreviewState("minimum")}>
					スキル強化の最小値を開く
				</Button>
				<Button onClick={() => setPreviewState("costIncrease")}>
					スキル強化のAP増加を開く
				</Button>
				<Button onClick={() => setPreviewState("insufficient")}>
					スキル強化の素材不足を開く
				</Button>
			</Stack>
			<Dialog
				fullWidth
				maxWidth="md"
				onClose={close}
				open={previewState !== null}
				scroll="body"
			>
				<DialogTitle>スキル</DialogTitle>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogContent>
					<Stack aria-label="スキルパラメータ" role="group">
						<SkillState />
						<Avatar aria-label="強化後へ" variant="square" />
						<SkillState
							afterLevel={selectedLevel}
							costIncrease={previewState === "costIncrease"}
						/>
					</Stack>
					<Stack aria-label="強化後レベル指定" role="group">
						<Button aria-label="最小" disabled={selectedLevel === 2} />
						<Button aria-label="1減らす" disabled={selectedLevel === 2} />
						<Typography>Lv</Typography>
						<Typography>{selectedLevel}</Typography>
						<Button aria-label="1増やす" disabled={selectedLevel === 10} />
						<Button aria-label="最大" disabled={selectedLevel === 10} />
					</Stack>
					<Stack aria-label="必要素材" role="group">
						<Chip label="必要素材" />
						<Divider />
						<ImageList cols={5}>
							<ImageListItem>
								<Badge
									badgeContent="×99"
									color="secondary"
									overlap="rectangular"
								>
									<Avatar variant="square">
										<span />
									</Avatar>
								</Badge>
							</ImageListItem>
						</ImageList>
					</Stack>
					<Divider />
				</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={close}>
						キャンセル
					</Button>
					<Button disabled={previewState === "insufficient"} onClick={close}>
						強化
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
