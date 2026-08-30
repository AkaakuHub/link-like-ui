import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
} from "@mui/material";
import { useState } from "react";

export function CommonDialogPreview() {
	const [dialogOpen, setDialogOpen] = useState(false);

	function closeDialog() {
		setDialogOpen(false);
	}

	return (
		<>
			<Button
				onClick={() => {
					setDialogOpen(true);
				}}
			>
				確認Popup
			</Button>
			<Dialog onClose={closeDialog} open={dialogOpen}>
				<DialogTitle>確認</DialogTitle>
				<DialogContent>
					<Stack sx={{ alignItems: "center", justifyContent: "center", minHeight: 96 }}>
						この内容でよろしいですか？
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button onClick={closeDialog} variant="outlined">
						キャンセル
					</Button>
					<Button onClick={closeDialog}>OK</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
