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

type PreviewState = "maximum" | "minimum" | "insufficient" | null;

const skillName = "スキル名スキル名スキル名スキル名スキル名スキル名";
const centerSkillName = "スキル名スキル名スキル名";
const skillDescription =
	"スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明スキル説明";

function SkillState({
	afterLevel,
	centerSkill,
}: {
	afterLevel?: number;
	centerSkill: boolean;
}) {
	const after = afterLevel !== undefined;
	return (
		<Stack aria-label={after ? "強化後" : "強化前"} role="group">
			<Typography variant="h6">
				{after ? "スキル名" : centerSkill ? centerSkillName : skillName}
			</Typography>
			<Typography>{skillDescription}</Typography>
			<Stack aria-label="スキルレベル" direction="row">
				<Typography>Lv</Typography>
				<Typography>{afterLevel ?? 2}</Typography>
			</Stack>
			{!centerSkill && (
				<Chip
					label={
						<>
							<span>AP</span>
							<span>10</span>
						</>
					}
				/>
			)}
		</Stack>
	);
}

function GrowSkillLevelPreview({ centerSkill }: { centerSkill: boolean }) {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const selectedLevel = previewState === "minimum" ? 2 : 10;
	const title = centerSkill ? "センタースキル" : "スキル";
	const buttonPrefix = centerSkill ? "センタースキル強化" : "スキル強化";

	return (
		<>
			<Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }} useFlexGap>
				<Button onClick={() => setPreviewState("maximum")}>{buttonPrefix}を開く</Button>
				<Button onClick={() => setPreviewState("minimum")}>
					{buttonPrefix}の最小値を開く
				</Button>
				<Button onClick={() => setPreviewState("insufficient")}>
					{buttonPrefix}の素材不足を開く
				</Button>
			</Stack>
			<Dialog
				fullWidth
				maxWidth="md"
				onClose={close}
				open={previewState !== null}
				scroll={centerSkill ? "paper" : "body"}
			>
				<DialogTitle>{title}</DialogTitle>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogContent>
					<Stack aria-label="スキルパラメータ" role="group">
						<SkillState centerSkill={centerSkill} />
						<Avatar aria-label="強化後へ" variant="square" />
						<SkillState afterLevel={selectedLevel} centerSkill={centerSkill} />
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
									badgeContent={centerSkill ? "9999/99999" : "×99"}
									color={previewState === "insufficient" ? "error" : "secondary"}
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

export function RhythmGameGrowSkillLevelPreview() {
	return <GrowSkillLevelPreview centerSkill={false} />;
}

export function RhythmGameGrowCenterSkillLevelPreview() {
	return <GrowSkillLevelPreview centerSkill />;
}
