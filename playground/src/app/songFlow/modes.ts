export const modes = [
	{ id: "quest", name: "Quest Live", steps: ["エリア選択", "ステージ選択"] },
	{ id: "daily", name: "Daily Live", steps: ["ステージ選択", "難易度選択"] },
	{
		id: "grade",
		name: "Grade Live",
		steps: ["シーズン選択", "シリーズ選択", "ステージ選択"],
	},
	{ id: "learning", name: "Learning Live", steps: ["習得楽曲セレクト"] },
	{
		id: "dream",
		name: "Dream Live",
		steps: ["シーズン選択", "シリーズ選択", "ステージ選択"],
	},
	{
		id: "grandPrix",
		name: "Live Grand Prix",
		steps: ["シリーズ選択", "ステージ選択"],
	},
] as const;
export type Mode = (typeof modes)[number];
export type Availability = "open" | "locked" | "maintenance";
export type Request = {
	mode: Mode["id"];
	route: number[];
	stageId: number;
	cards: number[];
	deck: number;
	friend: number | null;
};
