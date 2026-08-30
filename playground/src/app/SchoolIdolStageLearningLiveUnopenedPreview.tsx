import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Typography,
} from "@mui/material";
import { useState } from "react";

export function SchoolIdolStageLearningLiveUnopenedPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>楽曲未習得を開く</Button>
			<Dialog onClose={() => setOpen(false)} open={open}>
				<DialogTitle>楽曲未習得</DialogTitle>
				<DialogContent aria-label="楽曲未習得">
					<Typography>
						{"Fan Lv.が不足しているため、\n ラーニングライブをプレイできません。"}
					</Typography>
				</DialogContent>
				<DialogActions>
					<Button
						color="secondary"
						onClick={() => setOpen(false)}
						variant="text"
					>
						OK
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
