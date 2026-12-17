import { DeckActions, PointControl, OptionControl } from "./DeckActions";
import { CardChangeBoard } from "./CardChangeBoard";
import { PrepareStatus } from "./PrepareStatus";
import { useState } from "react";
import { cardImage, members, names } from "./MemberCard";
import type { Difficulty, Song } from "./songs";
const numbers = Array.from({ length: 10 }, (_, i) =>
	String(i + 1).padStart(2, "0"),
);
export type LiveSelection = {
	song: Song;
	level: Difficulty;
	deck: number;
	cards: number[];
	friend: number | null;
	consumePoint: number;
};
export function useRhythmDecks() {
	const [deck, choose] = useState(0);
	const [decks, setDecks] = useState(() =>
		numbers.map((_, index) =>
			members.map((id) => (index === 0 ? id * 1000 + 301 : null)),
		),
	);
	const [titles, setTitles] = useState(() =>
		numbers.map((_, i) => `デッキ${i + 1}`),
	);
	const [rate, setRate] = useState(1);
	return { deck, choose, decks, setDecks, titles, setTitles, rate, setRate };
}
export function RhythmPrepare({
	formation,
	song,
	level,
	back,
	start,
	home,
}: {
	formation: ReturnType<typeof useRhythmDecks>;
	song: Song;
	level: Difficulty;
	back: () => void;
	start: (selection: LiveSelection) => void;
	home: () => void;
}) {
	const { deck, choose, decks, setDecks, titles, setTitles, rate, setRate } =
		formation;
	const [swap, setSwap] = useState<number | null | "idle">("idle");
	const swapping = swap !== "idle";
	const [slide, setSlide] = useState<{
		cards: (number | null)[];
		direction: "left" | "right";
	} | null>(null);
	const [friend, pick] = useState<number | null>(null);
	const [phase, setPhase] = useState<"deck" | "friend" | "confirm">("deck");
	const cards = decks[deck];
	if (!cards) throw new Error("編成が存在しません");
	const [editing, edit] = useState<number | null>(null);
	const changeDeck = (next: number, direction: "left" | "right") => {
		if (slide || deck === next) return;
		setSlide({ cards, direction });
		choose(next);
	};
	function replace(next: (number | null)[]) {
		setDecks((previous) =>
			previous.map((group, i) => (i === deck ? next : group)),
		);
	}
	const apply = (card: number | null) => {
		replace(cards.map((item, i) => (i === editing ? card : item)));
		edit(null);
	};
	const selectSlot = (i: number) => {
		if (swap === "idle") {
			edit(i);
			return;
		}
		if (swap === null) {
			setSwap(i);
			return;
		}
		const first = cards[swap];
		const second = cards[i];
		if (first === undefined || second === undefined)
			throw new Error("編成枠が存在しません");
		const next = [...cards];
		next[i] = first;
		next[swap] = second;
		replace(next);
		setSwap(null);
	};
	const launch = () => {
		if (!cards.every((card): card is number => card !== null))
			throw new Error("編成に空きがあります");
		start({
			song,
			level,
			deck: deck + 1,
			cards,
			friend,
			consumePoint: rate * 10,
		});
	};
	function advance() {
		if (phase === "deck") setPhase("friend");
		else if (friend === null) setPhase("confirm");
		else launch();
	}
	return (
		<div data-screen="show" data-level={level} data-prepare="">
			<div data-safe="" inert={phase === "confirm"}>
				<header data-toolbar="">
					<button
						type="button"
						data-return=""
						aria-label="戻る"
						onClick={() =>
							swapping
								? setSwap("idle")
								: editing !== null
									? edit(null)
									: phase === "deck"
										? back()
										: setPhase("deck")
						}
					>
						<i data-gloss="" />
					</button>
					<div data-track="">
						<span>{level.toUpperCase()}</span>
						{song.title}
					</div>
					<span data-rating="">
						<i />
						{song.rate}
					</span>
					<span data-pp="">
						<i />
						プレイPt. 100/100
					</span>
					<span data-jewels="">0</span>
					<button type="button" data-home="" aria-label="ホーム" onClick={home}>
						<i />
					</button>
				</header>
				{editing !== null ? (
					<CardChangeBoard cards={cards} slot={editing} apply={apply} />
				) : (
					<>
						<section data-lineup="">
							{phase === "deck" ? (
								<>
									<DeckActions
										cards={cards}
										apply={replace}
										swapping={swapping}
										toggle={() => setSwap(swapping ? "idle" : null)}
									/>
									{!swapping && (
										<>
											<input
												data-deck-name=""
												aria-label="デッキ名"
												value={titles[deck]}
												onChange={(event) =>
													setTitles((old) =>
														old.map((name, i) =>
															i === deck ? event.target.value : name,
														),
													)
												}
											/>
											<button
												type="button"
												data-prev=""
												aria-label="前の編成"
												onClick={() => changeDeck((deck + 9) % 10, "left")}
											/>
											<button
												type="button"
												data-next=""
												aria-label="次の編成"
												onClick={() => changeDeck((deck + 1) % 10, "right")}
											/>
											<div data-deck-tabs="">
												{numbers.map((n, i) => (
													<button
														type="button"
														key={n}
														aria-pressed={deck === i}
														onClick={() =>
															changeDeck(i, i > deck ? "right" : "left")
														}
													>
														<i data-gloss="" />
														<span>{n}</span>
													</button>
												))}
											</div>
										</>
									)}
								</>
							) : (
								<div data-friend-title="">フレンドカードを選択してください</div>
							)}
							{slide && (
								<div
									data-lineup-cards=""
									data-slide={slide.direction}
									data-exit=""
									inert
								>
									{slide.cards.map((id, i) => (
										<button
											key={numbers[i]}
											type="button"
											data-empty={id === null}
										>
											{id !== null && <img src={cardImage(id)} alt="" />}
										</button>
									))}
								</div>
							)}
							<div
								key={deck}
								data-lineup-cards=""
								data-slide={slide?.direction}
								onAnimationEnd={() => setSlide(null)}
							>
								{members.map((id, i) => {
									const card = phase === "deck" ? cards[i] : id * 1000 + 302;
									if (card === undefined)
										throw new Error("編成カードが存在しません");
									return (
										<button
											type="button"
											key={id}
											data-empty={card === null}
											aria-label={
												card === null
													? `カードを追加 ${i + 1}`
													: names.get(Math.floor(card / 1000))
											}
											aria-pressed={
												swapping
													? i === swap
													: phase !== "deck" && friend === card
											}
											onClick={() =>
												phase === "deck"
													? selectSlot(i)
													: pick(friend === card ? null : card)
											}
										>
											{card !== null && <img src={cardImage(card)} alt="" />}
										</button>
									);
								})}
							</div>
						</section>
						<PrepareStatus cards={cards} />
						<OptionControl />
						<PointControl rate={rate} setRate={setRate} />
						<button
							type="button"
							data-ok=""
							disabled={swapping || cards.includes(null)}
							onClick={advance}
						>
							<i data-shell="" />
							<i data-gloss="" />
							<span>LIVE開始</span>
						</button>
					</>
				)}
			</div>
			{phase === "confirm" && (
				<div data-popup="" role="dialog">
					<article>
						フレンドカードが選択されていません。
						<footer>
							<button type="button" onClick={() => setPhase("friend")}>
								戻る
							</button>
							<button type="button" onClick={launch}>
								OK
							</button>
						</footer>
					</article>
				</div>
			)}
		</div>
	);
}
