import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	List,
	ListItem,
	ListItemText,
	ListSubheader,
	Slider,
	Switch,
	Tab,
	Tabs,
	ThemeProvider,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { rhythmGameOptionTheme } from "../../../src";

const liveVolumeRows = ["ノーツタップ音量", "SE", "VOICE", "楽曲"];
const systemVolumeRows = ["BGM", "SE", "VOICE"];
const toggleRows = [
	"ミラー",
	"同時押し補助線表示",
	"PERFECT+表示",
	"スキル発動表示",
	"センタースキルカットイン",
	"FEVER演出",
	"ALL PERFECT継続演出",
	"リリックビデオ表示",
];

type VolumeRowProps = {
	label: string;
};

function VolumeRow({ label }: VolumeRowProps) {
	const [value, setValue] = useState(70);

	return (
		<ListItem>
			<ListItemText primary={label} />
			<Slider
				max={100}
				onChange={(_event, nextValue) => {
					if (typeof nextValue === "number") setValue(nextValue);
				}}
				step={1}
				value={value}
			/>
			<Typography className="RhythmGameOption-value">{value}</Typography>
		</ListItem>
	);
}

function VolumePanel() {
	return (
		<>
			<List subheader={<ListSubheader>LIVE音量</ListSubheader>}>
				{liveVolumeRows.map((label) => (
					<VolumeRow key={`live-${label}`} label={label} />
				))}
			</List>
			<List subheader={<ListSubheader>システム音量</ListSubheader>}>
				{systemVolumeRows.map((label) => (
					<VolumeRow key={`system-${label}`} label={label} />
				))}
			</List>
		</>
	);
}

function RhythmGamePanel() {
	return (
		<List subheader={<ListSubheader>リズムゲーム表示設定</ListSubheader>}>
			{toggleRows.map((label) => (
				<ListItem key={label}>
					<ListItemText primary={label} />
					<span />
					<Switch defaultChecked />
				</ListItem>
			))}
		</List>
	);
}

export function RhythmGameOptionPreview() {
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState(0);

	return (
		<ThemeProvider theme={rhythmGameOptionTheme}>
			<Button onClick={() => setOpen(true)}>リズムゲーム設定を開く</Button>
			<Dialog onClose={() => setOpen(false)} open={open}>
				<DialogTitle>
					<Tabs onChange={(_event, value: number) => setTab(value)} value={tab}>
						<Tab label="リズムゲーム" />
						<Tab label="音量" />
					</Tabs>
				</DialogTitle>
				<DialogContent>{tab === 0 ? <RhythmGamePanel /> : <VolumePanel />}</DialogContent>
				<DialogActions>
					<Button color="inherit" onClick={() => setOpen(false)}>
						キャンセル
					</Button>
					<Button onClick={() => setOpen(false)}>OK</Button>
				</DialogActions>
			</Dialog>
		</ThemeProvider>
	);
}
