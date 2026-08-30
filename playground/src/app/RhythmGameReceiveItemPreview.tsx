import {
	Avatar,
	Badge,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	ImageList,
	ImageListItem,
	Stack,
} from "@mui/material";
import { useState } from "react";

type ItemPopupState = {
	kind: "prize" | "receive";
	layout: "normal" | "scroll";
} | null;

export function RhythmGameReceiveItemPreview() {
	const [popupState, setPopupState] = useState<ItemPopupState>(null);
	const close = () => setPopupState(null);
	const itemCount = popupState?.layout === "scroll" ? 8 : 5;

	return (
		<>
			<Stack direction="row" style={{ flexWrap: "wrap" }}>
				<Button
					onClick={() => setPopupState({ kind: "receive", layout: "normal" })}
				>
					獲得プライズ5件を開く
				</Button>
				<Button
					onClick={() => setPopupState({ kind: "receive", layout: "scroll" })}
				>
					獲得プライズ8件を開く
				</Button>
				<Button
					onClick={() => setPopupState({ kind: "prize", layout: "normal" })}
				>
					プライズ5件を開く
				</Button>
				<Button
					onClick={() => setPopupState({ kind: "prize", layout: "scroll" })}
				>
					プライズ8件を開く
				</Button>
			</Stack>
			<Dialog fullScreen maxWidth="lg" onClose={close} open={popupState !== null}>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogTitle
					variant={popupState?.kind === "prize" ? "subtitle1" : "h6"}
				>
					{popupState?.kind === "prize" ? "プライズ" : "獲得プライズ一覧"}
				</DialogTitle>
				<DialogContent dividers={popupState?.layout === "scroll"}>
					<ImageList cols={5}>
						{Array.from({ length: itemCount }, (_, index) => (
							<ImageListItem key={index}>
								<Badge
									badgeContent="×99"
									color="secondary"
									overlap="rectangular"
								>
									<Avatar variant="square" />
								</Badge>
							</ImageListItem>
						))}
					</ImageList>
				</DialogContent>
				<DialogActions>
					<Button color="secondary" onClick={close}>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
