import { useState } from "react";
import stats from "./cardStats.json";
import { cardImage, names } from "./MemberCard";

function CardPreview({ card }: { card: number | null }) {
	if (card === null) return <div data-slot-empty="" />;
	return <img src={cardImage(card)} alt={names.get(Math.floor(card / 1000))} />;
}
export function CardChangeBoard({
	cards,
	slot,
	apply,
}: {
	cards: (number | null)[];
	slot: number;
	apply: (card: number | null) => void;
}) {
	const previous = cards[slot];
	if (previous === undefined) throw new Error("編成枠が存在しません");
	const [picked, select] = useState<number | null>(previous);
	const data = stats.find((item) => item.card === picked);
	return (
		<section data-card-change="">
			<article>
				<div data-before="">
					<CardPreview card={previous} />
				</div>
				<div data-after="">
					<CardPreview card={picked} />
				</div>
				{data && (
					<>
						<div data-attributes="">
							{(["mental", "smile", "pure", "cool"] as const).map((key) => (
								<span key={key} data-attribute={key}>
									{data[key]}
								</span>
							))}
						</div>
						<div data-center-skill="">
							<strong>{data.skill}</strong>
							<p>{data.description}</p>
						</div>
					</>
				)}
			</article>
			<div data-candidates="">
				<button
					type="button"
					data-detach=""
					disabled={picked === null}
					onClick={() => select(null)}
				>
					はずす
				</button>
				<div data-scroll="">
					{stats.map(({ card }) => (
						<button
							type="button"
							key={card}
							disabled={cards.some((id, i) => i !== slot && id === card)}
							aria-pressed={picked === card}
							onClick={() => select(card)}
						>
							<CardPreview card={card} />
						</button>
					))}
				</div>
				<button data-apply="" type="button" onClick={() => apply(picked)}>
					OK
				</button>
			</div>
		</section>
	);
}
