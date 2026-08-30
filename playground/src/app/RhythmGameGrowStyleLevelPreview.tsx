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

const parameters = ["スマイル", "ピュア", "クール", "MENTAL"] as const;

export function RhythmGameGrowStyleLevelPreview() {
	const [previewState, setPreviewState] = useState<PreviewState>(null);
	const close = () => setPreviewState(null);
	const previousLevel = 5;
	const afterLevel =
		previewState === "minimum" ? previousLevel : previewState === "maximum" ? 10 : 6;
	const noChange = afterLevel === previousLevel;
	const insufficient = previewState === "insufficient";
	const resourceAmount = previewState === "maximum" ? 123456789 : 200;
	const cost = noChange ? 0 : previewState === "maximum" ? 123456567 : 100;

	return (
		<>
			<Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }} useFlexGap>
				<Button onClick={() => setPreviewState("normal")}>
					スタイルLv強化を開く
				</Button>
				<Button onClick={() => setPreviewState("minimum")}>
					スタイルLv強化の変更なしを開く
				</Button>
				<Button onClick={() => setPreviewState("maximum")}>
					スタイルLv強化の最大値を開く
				</Button>
				<Button onClick={() => setPreviewState("insufficient")}>
					スタイルLv強化の素材不足を開く
				</Button>
			</Stack>
			<Dialog
				maxWidth="xl"
				onClose={close}
				open={previewState !== null}
				scroll="body"
			>
				<DialogTitle>スタイルLv強化</DialogTitle>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogContent>
					<ImageList aria-label="スタイル能力値一覧" cols={2}>
						{parameters.map((parameter, index) => (
							<ImageListItem key={parameter}>
								<Stack aria-label={`スタイル能力値${parameter}`}>
									<Avatar
										aria-label={`スタイル属性icon${parameter}`}
										variant="square"
									/>
									<Typography>{parameter}</Typography>
									<Typography>64(+36)</Typography>
									<Avatar aria-label="能力値変更後へ" variant="square" />
									<Typography color={noChange ? "inherit" : "success"}>
										{noChange ? 100 : 110 + index * 2}
									</Typography>
								</Stack>
							</ImageListItem>
						))}
					</ImageList>
					<Stack aria-label="スタイルレベル指定" role="group">
						<Button aria-label="最小" disabled={noChange} />
						<Button aria-label="1減らす" disabled={noChange} />
						<Typography>Lv.</Typography>
						<Typography>{previousLevel}</Typography>
						<Avatar aria-label="レベル変更後へ" variant="square" />
						<Typography>{afterLevel}</Typography>
						<Button aria-label="1増やす" disabled={afterLevel === 10} />
						<Button aria-label="最大" disabled={afterLevel === 10} />
					</Stack>
					<Stack aria-label="必要素材">
						<Chip aria-label="必要素材見出し" label="必要素材" />
						<Typography>スタイルPt.</Typography>
						<Stack aria-label="スタイルPt.情報" direction="row">
							<Typography
								color={insufficient ? "error" : noChange ? "secondary" : "success"}
							>
								{resourceAmount.toLocaleString("en-US")}
							</Typography>
							<Typography>/</Typography>
							<Typography>{cost.toLocaleString("en-US")}</Typography>
						</Stack>
					</Stack>
					<Divider />
				</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={close}>
						キャンセル
					</Button>
					<Button
						color={insufficient ? "error" : "primary"}
						disabled={insufficient || noChange}
						onClick={close}
					>
						強化
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
