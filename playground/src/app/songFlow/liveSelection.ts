import paths from "./paths.json";
import areas from "./winter.json";
import type { Mode } from "./modes";
export type StageData = Pick<
	(typeof areas)[number]["stages"][number],
	"id" | "name" | "venue" | "hall" | "music" | "musicType"
> & {
	cost: number | null;
	score: number | null;
	level: number | null;
	livePoint?: number | null;
};
type Group = { id: number; label: string; children: (Group | StageData)[] };
type Option = { id: number; label: string };
type Selection =
	| { kind: "menu" }
	| { kind: "areas" }
	| { kind: "map"; area: (typeof areas)[number] }
	| { kind: "songs" }
	| { kind: "list"; items: Option[] }
	| { kind: "stage"; stage: StageData };
export function resolveSelection(
	mode: Mode | undefined,
	route: number[],
): Selection {
	if (!mode) return { kind: "menu" };
	if (mode.id === "quest") {
		if (route.length === 0) return { kind: "areas" };
		const area = areas.find((a) => a.area === route[0]);
		if (!area) throw new Error("エリアIDが不正です");
		if (route.length === 1) return { kind: "map", area };
		const stage = area.stages.find((s) => s.id === route[1]);
		if (!stage) throw new Error("エリア内にステージがありません");
		return { kind: "stage", stage };
	}
	if (mode.id === "learning") {
		if (route.length === 0) return { kind: "songs" };
		const stage = paths.learning
			.flatMap((item) => item.stages)
			.find((s) => s.id === route[0]);
		if (!stage) throw new Error("習得ステージがありません");
		return { kind: "stage", stage };
	}
	let items: (Group | StageData)[] = paths[mode.id];
	for (const id of route) {
		const match: Group | StageData | undefined = items.find(
			(item) => item.id === id,
		);
		if (!match) throw new Error("選択したステージがありません");
		if ("children" in match) items = match.children;
		else return { kind: "stage", stage: match };
	}
	return {
		kind: "list",
		items: items.map((item) => ({
			id: item.id,
			label: "children" in item ? item.label : item.name,
		})),
	};
}
