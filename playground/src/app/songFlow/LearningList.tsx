import paths from "./paths.json";
import { useState } from "react";
import { Jacket } from "./Jacket";
import { songs, type Song } from "./songs";
export function MusicInfo({ song }: { song: Song }) {
	return (
		<div data-song-info="">
			<Jacket song={song} />
			<section>
				<strong>{song.title}</strong>
				<span>
					{song.generation}期　{song.type}
				</span>
				<span>マスタリーLv. {song.mastery}</span>
				<span>{song.singer}</span>
			</section>
		</div>
	);
}
export function LearningList({
	song,
	select,
	proceed,
}: {
	song: Song;
	select: (s: Song) => void;
	proceed: (level: number) => void;
}) {
	const [filter, setFilter] = useState("すべて");
	const [order, setOrder] = useState("解放順");
	const tracks = songs
		.filter(
			(s) =>
				paths.learning.some((group) => group.id === s.id) &&
				(filter === "すべて" || s.type === filter),
		)
		.sort((a, b) =>
			order === "楽曲名"
				? a.title.localeCompare(b.title, "ja")
				: order === "マスタリーLv."
					? b.mastery - a.mastery
					: a.id - b.id,
		);
	return (
		<article data-stage-panel="">
			<div data-controls="">
				<strong>MUSIC LIST</strong>
				<select
					aria-label="楽曲タイプ"
					value={filter}
					onChange={(e) => {
						const type = e.target.value;
						setFilter(type);
						const first = songs.find(
							(s) =>
								s.type === type &&
								paths.learning.some((group) => group.id === s.id),
						);
						if (first && song.type !== type) select(first);
					}}
				>
					{[
						"すべて",
						...new Set(
							songs
								.filter((s) => paths.learning.some((g) => g.id === s.id))
								.map((s) => s.type),
						),
					].map((t) => (
						<option key={t}>{t}</option>
					))}
				</select>
				<select
					aria-label="並び替え"
					value={order}
					onChange={(e) => setOrder(e.target.value)}
				>
					{["解放順", "楽曲名", "マスタリーLv."].map((t) => (
						<option key={t}>{t}</option>
					))}
				</select>
			</div>
			<div data-grid="" data-scroll="">
				{tracks.map((s) => (
					<button
						type="button"
						key={s.id}
						data-track=""
						aria-pressed={song === s}
						onClick={() => select(s)}
					>
						<Jacket song={s} />
						{s.title}
					</button>
				))}
			</div>
			<MusicInfo song={song} />
			<div data-party="">
				{paths.learning
					.flatMap((g) => (g.id === song.id ? g.stages : []))
					.map((stage) => (
						<button
							type="button"
							data-action="next"
							key={stage.id}
							onClick={() => proceed(stage.id)}
						>
							Lv.{stage.level}
						</button>
					))}
			</div>
		</article>
	);
}
