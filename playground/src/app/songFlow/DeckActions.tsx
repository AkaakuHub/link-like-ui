import {
	DeckDetailDialog,
	ConsumePointDialog,
	type DetailCard,
} from "../../../../src/Components/Patterns/LiveSelection";
import { RhythmGameOptionDialog } from "./RhythmOptions";
import { useState } from "react";
import stats from "./cardStats.json";
import { members, cardImage } from "./MemberCard";

function details(card: number | null): DetailCard {
	if (card === null)
		return {
			empty: true,
			smile: 0,
			pure: 0,
			cool: 0,
			mental: 0,
			description: "",
		};
	const data = stats.find((item) => item.card === card);
	if (!data) throw new Error("カードのスキル情報がありません");
	return {
		...data,
		empty: false,
		image: cardImage(card),
		description: data.liveSkill,
	};
}

function recommended() {
	const ranked = [...stats].sort(
		(a, b) =>
			b.rarity - a.rarity || b.evolutions - a.evolutions || b.card - a.card,
	);
	return members.map((id) => {
		const entry = ranked.find((item) => item.member === id);
		if (!entry) throw new Error("編成できるカードがありません");
		return entry.card;
	});
}
function Surface() {
	return (
		<i data-shell="">
			<i data-gloss="" />
		</i>
	);
}
export function DeckActions({
	cards,
	swapping,
	toggle,
	apply,
}: {
	cards: (number | null)[];
	swapping: boolean;
	toggle: () => void;
	apply: (cards: number[]) => void;
}) {
	const [open, show] = useState(false);
	return (
		<>
			{swapping ? (
				<div data-swap-note="">
					{"並び替えるメンバーカードを\n1枚ずつ選択してください"}
				</div>
			) : (
				<>
					<button
						type="button"
						data-deck-action="detail"
						onClick={() => show(true)}
					>
						<Surface />
						<span>スキル確認</span>
					</button>
					<button
						type="button"
						data-deck-action="auto"
						onClick={() => apply(recommended())}
					>
						<Surface />
						<span>おすすめ編成</span>
					</button>
				</>
			)}
			<button
				type="button"
				data-deck-action="align"
				aria-pressed={swapping}
				onClick={toggle}
			>
				<Surface />
				<span>配置変更</span>
			</button>
			{open && (
				<DeckDetailDialog
					close={() => show(false)}
					cards={cards.map(details)}
				/>
			)}
		</>
	);
}
export function PointControl({
	rate,
	setRate,
}: {
	rate: number;
	setRate: (rate: number) => void;
}) {
	const [open, show] = useState(false);
	return (
		<>
			<button
				type="button"
				data-consume=""
				aria-label="消費プレイPt."
				onClick={() => show(true)}
			>
				<Surface />
				<span>消費プレイPt.</span>
				<b>{rate * 10}</b>
			</button>
			{open && (
				<ConsumePointDialog
					rate={rate}
					setRate={setRate}
					close={() => show(false)}
				/>
			)}
		</>
	);
}

export function OptionControl() {
	const [open, show] = useState(false);
	return (
		<>
			<button
				type="button"
				data-options=""
				aria-label="オプション"
				onClick={() => show(true)}
			>
				<i data-gloss="" />
			</button>
			{open && <RhythmGameOptionDialog close={() => show(false)} />}
		</>
	);
}
