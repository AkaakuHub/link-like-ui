import {
	Avatar,
	Badge,
	Button,
	Card,
	CardContent,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	List,
	ListItemButton,
	ListItemText,
	Typography,
} from "@mui/material";
import { useState } from "react";

function RecoveryCell({ disabled = false }: { disabled?: boolean }) {
	return (
		<ListItemButton aria-label={disabled ? "SisCa（回復不可）" : "SisCa"} disabled={disabled}>
			<Card>
				<CardContent>
					<Badge badgeContent="×99">
						<Avatar variant="square">
							<span />
						</Avatar>
					</Badge>
					<ListItemText primary="SisCa" />
					<Chip color="primary" label="回復可能回数" />
					<Typography variant="body1">30/30</Typography>
					<Chip color="secondary" label="回復可能回数" />
					<Typography variant="body2">30</Typography>
				</CardContent>
			</Card>
		</ListItemButton>
	);
}

export function RhythmGameStaminaListPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>回復方法一覧を開く</Button>
			<Dialog
				fullWidth
				maxWidth="md"
				onClose={() => setOpen(false)}
				open={open}
			>
				<DialogTitle>プレイPt.回復</DialogTitle>
				<IconButton aria-label="閉じる" onClick={() => setOpen(false)} />
				<DialogContent>
					<List>
						<RecoveryCell />
						<RecoveryCell disabled />
					</List>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>閉じる</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
