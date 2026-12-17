import icons from "./sections.json";
import type { StageData } from "./liveSelection";
const effects: Record<string, number[]> = icons;
export function SectionEffects({ stage }: { stage: StageData }) {
	const ids = effects[stage.id];
	if (!ids) throw new Error("ステージのセクション情報がありません");
	return (
		<div data-effects="">
			<strong>セクション効果</strong>
			{ids.map((id, index) => (
				<img
					key={stage.id + "-" + index}
					alt={"セクション" + (index + 1)}
					width={48}
					height={48}
					src={`/song-flow/icon_section_${id}.png`}
				/>
			))}
		</div>
	);
}
