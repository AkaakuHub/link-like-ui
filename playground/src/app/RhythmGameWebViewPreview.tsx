import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { useState } from "react";

export function RhythmGameWebViewPreview() {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>WebView Popupを開く</Button>
			<Dialog fullScreen maxWidth="md" onClose={close} open={open}>
				<DialogTitle>利用規約</DialogTitle>
				<DialogContent />
				<DialogActions>
					<Button color="secondary" onClick={close}>
						閉じる
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
