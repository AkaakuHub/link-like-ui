import type { Song } from "./songs";
export function Jacket({ song }: { song: Pick<Song, "id" | "title"> }) {
	return (
		<span data-jacket={song.id % 4} aria-hidden="true">
			<span>{song.title}</span>
		</span>
	);
}
