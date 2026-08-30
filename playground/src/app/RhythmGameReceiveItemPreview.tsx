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

type ReceiveItemVariant = "normal" | "scroll" | null;

export function RhythmGameReceiveItemPreview() {
	const [variant, setVariant] = useState<ReceiveItemVariant>(null);
	const close = () => setVariant(null);
	const itemCount = variant === "scroll" ? 8 : 5;

	return (
		<>
			<Stack direction="row">
				<Button onClick={() => setVariant("normal")}>獲得プライズ5件を開く</Button>
				<Button onClick={() => setVariant("scroll")}>獲得プライズ8件を開く</Button>
			</Stack>
			<Dialog fullScreen maxWidth="lg" onClose={close} open={variant !== null}>
				<IconButton aria-label="閉じる" onClick={close} />
				<DialogTitle>獲得プライズ一覧</DialogTitle>
				<DialogContent dividers={variant === "scroll"}>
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
