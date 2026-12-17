import {
	RhythmPrepare,
	useRhythmDecks,
	type LiveSelection,
} from "./RhythmPrepare";

import { useMemo, useState } from "react";
import { difficulties, songs, type Difficulty } from "./songs";
import { Jacket } from "./Jacket";
import { SongList } from "./SongList";
const orders = [
	"デフォルト",
	"五十音順",
	"楽曲レベル",
	"ハイスコア",
	"テクニカルスコア",
];
const filters = ["すべて", "スマイル", "ピュア", "クール"];
export function RhythmSelect({
	close,
	onConfirm,
	onNavigate,
}: {
	close: () => void;
	onConfirm: (selection: LiveSelection) => void;
	onNavigate: (name: string) => void;
}) {
	const formation = useRhythmDecks();
	const [preparing, prepare] = useState(false);
	const [level, setLevel] = useState<Difficulty>("normal");
	const [picked, pick] = useState(songs[0]);
	const [order, setOrder] = useState(0);
	const [filter, setFilter] = useState(0);
	const [panel, setPanel] = useState<
		"filter" | "mastery" | "confirm" | "mission" | null
	>(null);
	const tracks = useMemo(
		() =>
			songs
				.filter((s) => filter === 0 || s.type === filters[filter])
				.sort((a, b) => {
					switch (order) {
						case 1:
							return a.title.localeCompare(b.title, "ja");
						case 2:
							return b.levels[level] - a.levels[level];
						case 3:
							return b.scores[level] - a.scores[level];
						case 4:
							return b.technical - a.technical;
						default:
							return a.id - b.id;
					}
				}),
		[level, order, filter],
	);
	const song = picked && tracks.includes(picked) ? picked : tracks[0];
	if (!song) throw new Error("選択対象の楽曲がありません");
	function goToPrepare() {
		setPanel(null);
		prepare(true);
	}
	if (preparing)
		return (
			<RhythmPrepare
				formation={formation}
				song={song}
				level={level}
				back={() => prepare(false)}
				home={close}
				start={onConfirm}
			/>
		);
	return (
		<div data-screen="show" data-level={level}>
			<div data-safe="" inert={panel !== null}>
				<SongList tracks={tracks} song={song} level={level} onSelect={pick} />
				<section data-selected="">
					<Jacket song={song} />
					<button
						type="button"
						data-mastery=""
						onClick={() => setPanel("mastery")}
					>
						マスタリーLv. {song.mastery}
					</button>
					<div data-difficulties="">
						{difficulties.map((d) => (
							<button
								type="button"
								key={d}
								data-difficulty=""
								aria-pressed={level === d}
								onClick={() => setLevel(d)}
							>
								<i data-gloss="" />
								<b>{song.levels[d]}</b>
								<small>{d.toUpperCase()}</small>
							</button>
						))}
					</div>
				</section>
				<div data-rate="">
					TECHNICAL SCORE <b>{song.technical.toFixed(4)}%</b>
					<span>レート　{song.rate}</span>
				</div>
				<header data-toolbar="">
					<span data-rank="">
						Rank<b>D</b>
					</span>
					<span data-user="">
						<i />
						プレイヤー
					</span>
					<button
						type="button"
						data-filter=""
						aria-label="フィルター"
						onClick={() => setPanel("filter")}
					/>
					<select
						aria-label="並び替え"
						value={order}
						onChange={(e) => setOrder(Number(e.target.value))}
					>
						{orders.map((title, i) => (
							<option value={i} key={title}>
								{title}
							</option>
						))}
					</select>
					<span data-rating="">
						<i />
						{song.rate}
					</span>
					<span data-pp="">
						<i />
						プレイPt. 100/100
					</span>
					<span data-jewels="">0</span>
					<button type="button" data-home="" aria-label="戻る" onClick={close}>
						<i />
					</button>
				</header>
				<aside data-side="">
					<button type="button" onClick={() => setPanel("mission")}>
						<i data-box="" />
						<i data-ribbon="" />
						<span>ミッション</span>
					</button>
				</aside>
				<footer data-footer="">
					{(["event", "training", "formation"] as const).map((key, index) => (
						<button
							key={key}
							data-link={key}
							type="button"
							onClick={() => onNavigate(key)}
						>
							<i data-shell="" />
							<i data-gloss="" />
							<span>{["イベント", "育成", "編成"][index]}</span>
						</button>
					))}
				</footer>
				<button
					type="button"
					data-ok=""
					onClick={() =>
						level === "master" ? setPanel("confirm") : goToPrepare()
					}
				>
					<i data-shell="" />
					<i data-gloss="" />
					<span>決定</span>
				</button>
			</div>
			{panel && (
				<div data-popup="" role="dialog" aria-modal="true">
					<article>
						{panel === "filter" && (
							<>
								<strong>楽曲タイプ</strong>
								{filters.map((title, i) => (
									<button
										type="button"
										key={title}
										aria-pressed={filter === i}
										onClick={() => {
											setFilter(i);
											setPanel(null);
										}}
									>
										{title}
									</button>
								))}
							</>
						)}
						{panel === "mastery" && (
							<>
								<strong>{song.title}</strong>マスタリーLv. {song.mastery}
							</>
						)}
						{panel === "mission" && (
							<>
								<strong>楽曲ミッション</strong>
								{difficulties.map((d) => (
									<div key={d}>
										{d.toUpperCase()}　{song.scores[d].toLocaleString("ja-JP")}
									</div>
								))}
							</>
						)}
						{panel === "confirm" && (
							<>
								<strong>確認</strong>
								難易度「MASTER」は複数の指でプレイする譜面です。
							</>
						)}
						<footer>
							<button
								type="button"
								data-rhythm-game
								data-cancel=""
								onClick={() => setPanel(null)}
							>
								{panel === "confirm" ? "キャンセル" : "閉じる"}
							</button>
							{panel === "confirm" && (
								<button
									type="button"
									data-rhythm-game
									onClick={() => goToPrepare()}
								>
									OK
								</button>
							)}
						</footer>
					</article>
				</div>
			)}
		</div>
	);
}
