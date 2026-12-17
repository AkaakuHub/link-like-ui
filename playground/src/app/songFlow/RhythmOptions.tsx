import { LiveDialog } from "../../../../src/Components/Patterns/LiveSelection";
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
	{
		label: "ノーツ速度",
		value: "5.00",
		minorDown: "-0.1",
		majorDown: "-1",
		minorUp: "+0.1",
		majorUp: "+1",
	},
	{
		label: "ノーツ開始位置",
		value: "0",
		minorDown: "-1",
		majorDown: "-10",
		minorUp: "+1",
		majorUp: "+10",
	},
	{
		label: "音声タイミング",
		value: "0.00",
		minorDown: "-0.01",
		majorDown: "-0.1",
		minorUp: "+0.01",
		majorUp: "+0.1",
	},
	{
		label: "判定タイミング",
		value: "0.00",
		minorDown: "-0.01",
		majorDown: "-0.1",
		minorUp: "+0.01",
		majorUp: "+0.1",
	},
	{
		label: "レーン幅",
		value: "100",
		minorDown: "-5",
		majorDown: "-10",
		minorUp: "+5",
		majorUp: "+10",
	},
	{
		label: "レーン分割数",
		value: "OFF",
		minorDown: "-",
		majorDown: "-",
		minorUp: "+",
		majorUp: "+",
	},
	{
		label: "レーンの暗さ表示",
		value: "50",
		minorDown: "-10",
		majorDown: "-10",
		minorUp: "+10",
		majorUp: "+10",
	},
	{
		label: "背景の暗さ表示",
		value: "50",
		minorDown: "-10",
		majorDown: "-10",
		minorUp: "+10",
		majorUp: "+10",
	},
	{
		label: "FAST/SLOW表示",
		value: "PERFECT以下",
		minorDown: "<",
		majorDown: "<",
		minorUp: ">",
		majorUp: ">",
	},
	{
		label: "FAST/SLOWの表示位置",
		value: "0",
		minorDown: "-",
		majorDown: "-",
		minorUp: "+",
		majorUp: "+",
	},
	{
		label: "非表示判定",
		value: "PERFECT以上",
		minorDown: "<",
		majorDown: "<",
		minorUp: ">",
		majorUp: ">",
	},
	{
		label: "判定文字の表示位置",
		value: "0",
		minorDown: "-",
		majorDown: "-",
		minorUp: "+",
		majorUp: "+",
	},
	{
		label: "TECHNICAL  SCORE表示",
		value: "OFF",
		minorDown: "<",
		majorDown: "<",
		minorUp: ">",
		majorUp: ">",
	},
	{
		label: "フレームレート",
		value: "120 FPS",
		minorDown: "<",
		majorDown: "<",
		minorUp: ">",
		majorUp: ">",
	},
] as const;

export function RhythmGameOptionDialog({ close }: { close: () => void }) {
	const [sound, setSound] = useState(false);
	return (
		<LiveDialog label="オプション" close={close}>
			<section data-rhythm-options="">
				<div role="tablist">
					<button
						type="button"
						role="tab"
						aria-selected={!sound}
						onClick={() => setSound(false)}
					>
						リズムゲーム
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={sound}
						onClick={() => setSound(true)}
					>
						音量
					</button>
				</div>
				<div data-scroll="" hidden={sound}>
					{rangeRows.map((row) => (
						<label key={row.label}>
							{row.label}
							<span>{row.value}</span>
						</label>
					))}
					{toggleRows.map((label) => (
						<label key={label}>
							{label}
							<input type="checkbox" />
						</label>
					))}
				</div>
				<div data-scroll="" hidden={!sound}>
					{[...liveVolumeRows, ...systemVolumeRows].map((label, index) => (
						<label key={label + index}>
							{label}
							<input type="range" defaultValue={70} />
						</label>
					))}
				</div>
				<footer>
					<button
						type="button"
						data-rhythm-game=""
						data-cancel=""
						onClick={close}
					>
						キャンセル
					</button>
					<button type="button" data-rhythm-game="" onClick={close}>
						OK
					</button>
				</footer>
			</section>
		</LiveDialog>
	);
}
