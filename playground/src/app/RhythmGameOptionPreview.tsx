import {
	Box,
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
	Typography,
} from "@mui/material";
import { useState } from "react";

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

const rangeRows = [
	{ label: "ノーツ速度", value: "5.00", minorDown: "-0.1", majorDown: "-1", minorUp: "+0.1", majorUp: "+1" },
	{ label: "ノーツ開始位置", value: "0", minorDown: "-1", majorDown: "-10", minorUp: "+1", majorUp: "+10" },
	{ label: "音声タイミング", value: "0.00", minorDown: "-0.01", majorDown: "-0.1", minorUp: "+0.01", majorUp: "+0.1" },
	{ label: "判定タイミング", value: "0.00", minorDown: "-0.01", majorDown: "-0.1", minorUp: "+0.01", majorUp: "+0.1" },
	{ label: "レーン幅", value: "100", minorDown: "-5", majorDown: "-10", minorUp: "+5", majorUp: "+10" },
	{ label: "レーン分割数", value: "OFF", minorDown: "-", majorDown: "-", minorUp: "+", majorUp: "+" },
	{ label: "レーンの暗さ表示", value: "50", minorDown: "-10", majorDown: "-10", minorUp: "+10", majorUp: "+10" },
	{ label: "背景の暗さ表示", value: "50", minorDown: "-10", majorDown: "-10", minorUp: "+10", majorUp: "+10" },
	{ label: "FAST/SLOW表示", value: "PERFECT以下", minorDown: "<", majorDown: "<", minorUp: ">", majorUp: ">" },
	{ label: "FAST/SLOWの表示位置", value: "0", minorDown: "-", majorDown: "-", minorUp: "+", majorUp: "+" },
	{ label: "非表示判定", value: "PERFECT以上", minorDown: "<", majorDown: "<", minorUp: ">", majorUp: ">" },
	{ label: "判定文字の表示位置", value: "0", minorDown: "-", majorDown: "-", minorUp: "+", majorUp: "+" },
	{ label: "TECHNICAL  SCORE表示", value: "OFF", minorDown: "<", majorDown: "<", minorUp: ">", majorUp: ">" },
	{ label: "フレームレート", value: "120 FPS", minorDown: "<", majorDown: "<", minorUp: ">", majorUp: ">" },
] as const;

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
		<List className="RhythmGameOption-panel">
			{rangeRows.slice(0, 3).map((row) => (
				<RangeRow key={row.label} {...row} />
			))}
			<ListItem className="RhythmGameOption-note">
				楽曲の再生タイミングを遅くする場合は「＋」に、{"\n"}
				早くする場合は「－」に調整してください。
			</ListItem>
			{rangeRows.slice(3, 4).map((row) => (
				<RangeRow key={row.label} {...row} />
			))}
			<ListItem className="RhythmGameOption-note">
				実際に判定する位置を判定ラインより上にする場合は「＋」に、{"\n"}
				下にする場合は「－」に調整してください。
			</ListItem>
			{rangeRows.slice(4, 13).map((row) => (
				<RangeRow key={row.label} {...row} />
			))}
			{toggleRows.map((label) => (
				<ListItem className="RhythmGameOption-toggle" key={label}>
					<ListItemText primary={label} />
					<Switch defaultChecked />
				</ListItem>
			))}
			<RangeRow {...rangeRows[13]} />
		</List>
	);
}

type RangeRowProps = (typeof rangeRows)[number];

function RangeRow({ label, majorDown, majorUp, minorDown, minorUp, value }: RangeRowProps) {
	return (
		<ListItem className="RhythmGameOption-range">
			<ListItemText primary={label} />
			<Box className="RhythmGameOption-rangeControls">
				<Button>{majorDown}</Button>
				<Button>{minorDown}</Button>
				<Typography className="RhythmGameOption-value">{value}</Typography>
				<Button>{minorUp}</Button>
				<Button>{majorUp}</Button>
			</Box>
		</ListItem>
	);
}

export function RhythmGameOptionPreview() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>リズムゲーム設定を開く</Button>
			<RhythmGameOptionDialog open={open} close={() => setOpen(false)} />
		</>
	);
}
export function RhythmGameOptionDialog({
	open,
	close,
	container,
}: {
	open: boolean;
	close: () => void;
	container?: HTMLElement;
}) {
	const [tab, setTab] = useState(0);
	return (
		<Dialog container={container} maxWidth="xl" onClose={close} open={open}>
			<DialogTitle>
				<Tabs onChange={(_event, value: number) => setTab(value)} value={tab}>
					<Tab label="リズムゲーム" />
					<Tab label="音量" />
				</Tabs>
			</DialogTitle>
			<DialogContent>
				{tab === 0 ? <RhythmGamePanel /> : <VolumePanel />}
			</DialogContent>
			<DialogActions>
				<Button color="inherit" onClick={close}>
					キャンセル
				</Button>
				<Button onClick={close}>OK</Button>
			</DialogActions>
		</Dialog>
	);
}
