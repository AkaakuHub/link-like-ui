import {
	Avatar,
	Badge,
	Button,
	ButtonGroup,
	Card,
	CardContent,
	Checkbox,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	FormControlLabel,
	IconButton,
	List,
	ListItem,
	ListItemText,
	ListSubheader,
	Radio,
	RadioGroup,
	Typography,
} from "@mui/material";
import { useState } from "react";

export function RhythmGameAutoConfigPreview() {
	const [open, setOpen] = useState(false);
	const [playCount, setPlayCount] = useState(1);

	return (
		<>
			<Button onClick={() => setOpen(true)}>AUTOプレイ設定を開く</Button>
			<Dialog fullScreen onClose={() => setOpen(false)} open={open}>
				<DialogTitle>AUTOプレイ設定</DialogTitle>
				<IconButton aria-label="閉じる" onClick={() => setOpen(false)} />
				<DialogContent>
					<List dense subheader={<ListSubheader>AUTOプレイ回数</ListSubheader>}>
						<RadioGroup defaultValue="point">
							<FormControlLabel
								control={<Radio />}
								label="プレイPt.がなくなるまでLIVEする"
								value="point"
							/>
							<FormControlLabel
								control={<Radio />}
								label="指定の回数をLIVEする"
								value="count"
							/>
						</RadioGroup>
						<ButtonGroup size="small" variant="text">
							<Button onClick={() => setPlayCount(Math.max(1, playCount - 10))}>-10</Button>
							<Button onClick={() => setPlayCount(Math.max(1, playCount - 1))}>-1</Button>
							<Typography>{playCount}</Typography>
							<Button onClick={() => setPlayCount(playCount + 1)}>+1</Button>
							<Button onClick={() => setPlayCount(playCount + 10)}>+10</Button>
						</ButtonGroup>
					</List>
					<List subheader={<ListSubheader>消費するアイテム</ListSubheader>}>
						<ListItem>
							<Checkbox defaultChecked />
							<Card>
								<CardContent>
									<Badge badgeContent="×99">
										<Avatar variant="square" />
									</Badge>
									<ListItemText primary="SisCa" />
									<Chip color="primary" label="回復可能回数" />
									<Typography variant="body1">30/30</Typography>
									<Chip color="secondary" label="回復可能回数" />
									<Typography variant="body2">30</Typography>
								</CardContent>
							</Card>
						</ListItem>
					</List>
				</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={() => setOpen(false)}>
						キャンセル
					</Button>
					<Button onClick={() => setOpen(false)}>OK</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}
