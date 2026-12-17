import { RhythmGameOptionDialog } from "../RhythmGameOptionPreview";
import { useState } from "react";
import {
	DeckDetailDialog,
	type DetailCard,
} from "../RhythmGameDeckDetailPreview";
import { ConsumePointDialog } from "../RhythmGameConsumePointPreview";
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
	const [container, show] = useState<HTMLDialogElement | null>(null);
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
						onClick={(event) => show(event.currentTarget.closest("dialog"))}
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
			{container && (
				<DeckDetailDialog
					container={container}
					open
					close={() => show(null)}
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
	const [container, show] = useState<HTMLDialogElement | null>(null);
	return (
		<>
			<button
				type="button"
				data-consume=""
				aria-label="消費プレイPt."
				onClick={(event) => show(event.currentTarget.closest("dialog"))}
			>
				<Surface />
				<span>消費プレイPt.</span>
				<b>{rate * 10}</b>
			</button>
			{container && (
				<ConsumePointDialog
					container={container}
					open
					rate={rate}
					setRate={setRate}
					close={() => show(null)}
				/>
			)}
		</>
	);
}

export function OptionControl() {
	const [container, show] = useState<HTMLDialogElement | null>(null);
	return (
		<>
			<button
				type="button"
				data-options=""
				aria-label="オプション"
				onClick={(event) => show(event.currentTarget.closest("dialog"))}
			>
				<i data-gloss="" />
			</button>
			{container && (
				<RhythmGameOptionDialog
					open
					close={() => show(null)}
					container={container}
				/>
			)}
		</>
	);
}
