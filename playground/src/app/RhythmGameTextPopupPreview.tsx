import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";

type TextPopupVariant = "plain" | "title" | "buttons" | null;

export function RhythmGameTextPopupPreview() {
	const [variant, setVariant] = useState<TextPopupVariant>(null);
	const close = () => setVariant(null);

	return (
		<>
			<Stack direction="row">
				<Button onClick={() => setVariant("plain")}>本文Popupを開く</Button>
				<Button onClick={() => setVariant("title")}>タイトル付き本文Popupを開く</Button>
				<Button onClick={() => setVariant("buttons")}>2ボタン本文Popupを開く</Button>
			</Stack>
			<Dialog maxWidth="sm" onClose={close} open={variant !== null} scroll="body">
				<IconButton aria-label="閉じる" onClick={close} />
				{variant !== "plain" && <DialogTitle>解放条件</DialogTitle>}
				<DialogContent>
					<Typography>本文</Typography>
				</DialogContent>
				<DialogActions>
					{variant === "title" && (
						<Button color="secondary" onClick={close}>
							閉じる
						</Button>
					)}
					{variant === "buttons" && (
						<>
							<Button color="secondary" onClick={close}>
								閉じる
							</Button>
							<Button onClick={close}>OK</Button>
						</>
					)}
				</DialogActions>
			</Dialog>
		</>
	);
}
