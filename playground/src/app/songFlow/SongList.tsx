import { musicCellTransform } from "../../../../src/theme/songFlow/musicScroll";
import { useCarousel } from "./useCarousel";
import { Jacket } from "./Jacket";
import { difficulties, type Difficulty, type Song } from "./songs";
type Props = {
	tracks: Song[];
	song: Song;
	level: Difficulty;
	onSelect: (track: Song) => void;
};
export function SongList({ tracks, song, level, onSelect }: Props) {
	const { offset, go, down, slide, up } = useCarousel(tracks, song, onSelect);
	const center = Math.round(offset);
	return (
		<div
			data-list=""
			onWheel={(event) => {
				if (event.deltaY) go(center + Math.sign(event.deltaY));
			}}
		>
			{Array.from({ length: 11 }, (_, slot) => {
				const index = center + slot - 5;
				const track =
					tracks[((index % tracks.length) + tracks.length) % tracks.length];
				const transform = musicCellTransform(index - offset);
				if (!track || !transform) return null;
				return (
					<button
						type="button"
						data-song=""
						key={index}
						style={transform}
						aria-pressed={index === center}
						tabIndex={index === center ? 0 : -1}
						onPointerDown={down}
						onPointerMove={slide}
						onPointerUp={(e) => up(e, index)}
						onPointerCancel={() => go(center, true)}
						onClick={(e) => {
							if (e.detail === 0) go(index);
						}}
						onKeyDown={(event) => {
							if (event.key === "ArrowDown" || event.key === "ArrowUp") {
								event.preventDefault();
								go(center + (event.key === "ArrowUp" ? -1 : 1));
							}
						}}
					>
						<i data-gloss="" />
						<Jacket song={track} />
						<span data-generation="">{track.generation}期</span>
						<i data-music-type={track.type} />
						<strong data-title="">{track.title}</strong>
						<span data-singer="">{track.singer}</span>
						<span data-caption="level">楽曲Lv.</span>
						<span data-number="level">{track.levels[level]}</span>
						<span data-caption="score">ハイスコア</span>
						<span data-number="score">
							{track.scores[level].toLocaleString("ja-JP")}
						</span>
						<span data-clear="">
							{difficulties.map((d) => (
								<i key={d} data-cleared={track.scores[d] > 0} />
							))}
						</span>
					</button>
				);
			})}
		</div>
	);
}
