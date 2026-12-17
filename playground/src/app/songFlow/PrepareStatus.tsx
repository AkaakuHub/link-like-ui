import stats from "./cardStats.json";
import { cardImage } from "./MemberCard";
const parameters = ["mental", "smile", "pure", "cool"] as const;
export function PrepareStatus({ cards }: { cards: (number | null)[] }) {
	const team = cards
		.filter((card) => card !== null)
		.map((card) => {
			const entry = stats.find((item) => item.card === card);
			if (!entry) throw new Error("カードの初期値がありません");
			return entry;
		});
	const center = team.find((item) => item.card === cards[0]);
	const sum = (key: (typeof parameters)[number]) =>
		team.reduce((total, item) => total + item[key], 0);
	return (
		<div data-prepare-status="">
			<article>
				{center ? (
					<>
						<img src={cardImage(center.card)} alt="" />
						<small>Lv. 1</small>
						<div>
							<span>センタースキル</span>
							<strong>{center.skill}</strong>
							<p>{center.description}</p>
						</div>
					</>
				) : (
					<strong data-no-center="">センター効果なし</strong>
				)}
			</article>
			<section>
				{parameters.map((key) => (
					<div data-parameter={key} key={key}>
						{key === "mental" && "MENTAL"}
						<span>{sum(key)}</span>
					</div>
				))}
				<div data-total="">
					合計アピール値<span>{sum("smile") + sum("pure") + sum("cool")}</span>
				</div>
			</section>
		</div>
	);
}
