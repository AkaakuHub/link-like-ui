import {
	Avatar,
	Badge,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Typography,
} from "@mui/material";
import { useState } from "react";

export function RhythmGameItemDescriptionPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>アイテム詳細を開く</Button>
			<Dialog
				maxWidth={false}
				onClose={() => setOpen(false)}
				open={open}
				scroll="body"
			>
				<DialogTitle>アイテム詳細</DialogTitle>
				<IconButton aria-label="閉じる" onClick={() => setOpen(false)} />
				<DialogContent>
					<Badge badgeContent="×99" overlap="rectangular">
						<Avatar variant="square">
							<span />
						</Avatar>
					</Badge>
					<Typography variant="h6">SIsCa</Typography>
					<Typography variant="body1">
						{"School idol smart Cashの略称。\nLink-Like O.S.内で仕様できる通過。"}
					</Typography>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
