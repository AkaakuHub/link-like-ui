import music from "./music.json";
import charts from "./charts.json";
export const difficulties = ["normal", "hard", "expert", "master"] as const;
export type Difficulty = (typeof difficulties)[number];
export type Song = {
	id: number;
	title: string;
	singer: string;
	generation: number;
	type: string;
	levels: Record<Difficulty, number>;
	scores: Record<Difficulty, number>;
	technical: number;
	rate: number;
	mastery: number;
};
export function musicById(id: number) {
	const record = music.find((item) => item.id === id);
	if (!record) throw new Error(`楽曲がありません（${id}）`);
	return record;
}
export const songs: Song[] = charts.map((chart) => {
	const song = musicById(chart.id);

	const type = ["スマイル", "ピュア", "クール"][song.type - 1];
	if (!type) throw new Error("楽曲タイプが不正です");
	return {
		...song,
		levels: chart.levels,
		type,
		scores: { normal: 0, hard: 0, expert: 0, master: 0 },
		technical: 0,
		rate: 0,
		mastery: 1,
	};
});
