import {
	Button,
	Checkbox,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	List,
	ListItem,
	ListItemText,
	Slider,
	Tab,
	Tabs,
	Typography,
} from "@mui/material";
import { useState } from "react";

const tabs = [
	"システム",
	"スクステ",
	"活動記録",
	"With×STATION",
	"With×MEETS",
	"Fes×LIVE",
];

const soundRows = ["効果音", "BGM", "システム音", "ライブ音声"];

type SoundRowProps = {
	dense?: boolean;
	label: string;
};

function SoundRow({ dense = false, label }: SoundRowProps) {
	const [muted, setMuted] = useState(false);
	const [value, setValue] = useState(50);

	return (
		<ListItem dense={dense} disableGutters disablePadding>
			<ListItemText primary={label} />
			<Checkbox
				checked={muted}
				onChange={(event) => {
					setMuted(event.target.checked);
				}}
			/>
			<Slider
				max={70}
				onChange={(_event, nextValue) => {
					if (typeof nextValue === "number") setValue(nextValue);
				}}
				size={dense ? "small" : "medium"}
				step={1}
				value={value}
			/>
			<Typography>{value}</Typography>
		</ListItem>
	);
}

export function SoundSettingsPreview() {
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState(0);

	return (
		<>
			<Button onClick={() => setOpen(true)}>サウンド設定を開く</Button>
			<Dialog maxWidth="md" onClose={() => setOpen(false)} open={open}>
				<DialogTitle>サウンド設定</DialogTitle>
				<DialogContent>
					<List dense disablePadding>
						<SoundRow dense label="マスター" />
					</List>
					<Tabs
						onChange={(_event, value: number) => setTab(value)}
						value={tab}
						variant="fullWidth"
					>
						{tabs.map((label) => (
							<Tab key={label} label={label} />
						))}
					</Tabs>
					<List disablePadding>
						{soundRows.map((label) => (
							<SoundRow key={label} label={label} />
						))}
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
