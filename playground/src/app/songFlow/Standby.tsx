import { SectionEffects } from "./SectionEffects";
import { StageHeader } from "./StageHeader";
import type { StageData } from "./liveSelection";
import { StageNavigation } from "./StageNavigation";
import { members, MemberCard, cardImage } from "./MemberCard";
import { Hall } from "./QuestMap";
import { useState } from "react";
import type { Request } from "./modes";
export function Standby({
	stage,
	request,
	back,
	menu,
	home,
	start,
}: {
	stage: StageData;
	request: Omit<Request, "cards" | "deck" | "friend">;
	back: () => void;
	menu: () => void;
	home: () => void;
	start: (request: Request) => void;
}) {
	const [deck, setDeck] = useState(1);
	const [best, setBest] = useState(false);
	const [friend, setFriend] = useState<number | null>(null);
	const [step, setStep] = useState<"deck" | "friend" | "confirm">("deck");
	const [decks, setDecks] = useState(
		() =>
			new Map(
				[1, 2].map((index) => [
					index,
					members.map((id) => id * 1000 + 300 + index),
				]),
			),
	);
	const cards = decks.get(best ? 2 : deck);
	if (!cards) throw new Error("デッキがありません");
	const [slot, setSlot] = useState<number | null>(null);
	const finish = () =>
		start({ ...request, deck: best ? 0 : deck, friend, cards });
	const change = (value: number) => {
		setDeck(value);
	};
	const previous = () => {
		if (slot !== null) setSlot(null);
		else if (step === "deck") back();
		else setStep(step === "confirm" ? "friend" : "deck");
	};
	return (
		<>
			<div data-screen="stage">
				<StageHeader title="LIVE準備" />
				<article
					data-stage-panel=""
					data-standby={step === "deck" ? "" : undefined}
					inert={step === "confirm" || slot !== null}
				>
					{step === "deck" ? (
						<>
							<Hall stage={stage} />
							<SectionEffects stage={stage} />
							<div data-deck-header="">
								<button
									type="button"
									aria-label="前のデッキ"
									disabled={best || deck === 1}
									onClick={() => change(deck - 1)}
								>
									〈
								</button>
								<strong data-deck-name="">
									{best ? "BEST LOVE" : "デッキ " + deck}
								</strong>
								<button
									type="button"
									aria-label="次のデッキ"
									disabled={best || deck === 2}
									onClick={() => change(deck + 1)}
								>
									〉
								</button>
							</div>
							<div data-deck="">
								{cards.map((card, index) => (
									<MemberCard
										key={card}
										card={card}
										disabled={best}
										selected={slot === index}
										select={() => setSlot(index)}
									/>
								))}
							</div>
							<div data-standby-actions="">
								<button
									type="button"
									data-action={best ? "" : "next"}
									aria-pressed={!best}
									onClick={() => setBest(false)}
								>
									マイデッキ
								</button>
								<button
									type="button"
									data-action={best ? "next" : ""}
									aria-pressed={best}
									onClick={() => setBest(true)}
								>
									BEST LOVE
								</button>
								<button
									type="button"
									data-action="next"
									onClick={() => setStep("friend")}
								>
									LIVE開始
								</button>
							</div>
						</>
					) : (
						<>
							<h2>フレンドカード選択</h2>
							<div data-choices="" data-scroll="">
								{members.map((id) => (
									<button
										type="button"
										data-friend=""
										key={id}
										aria-pressed={friend === id}
										onClick={() => setFriend(id)}
									>
										<img src={cardImage(id * 1000 + 301)} alt="" />
										カード{id}
									</button>
								))}
							</div>
							<div data-controls="">
								<button
									type="button"
									data-action=""
									onClick={() => setFriend(null)}
								>
									選択解除
								</button>
								<button
									type="button"
									data-action="next"
									onClick={() =>
										friend === null ? setStep("confirm") : finish()
									}
								>
									LIVE開始
								</button>
							</div>
						</>
					)}
				</article>
				{slot !== null && (
					<div data-popup="">
						<article>
							<strong>カード選択</strong>
							<div data-card-options="">
								{[301, 302].map((style) => {
									const member = members[slot];
									if (!member) throw new Error("メンバーがありません");
									const id = member * 1000 + style;
									return (
										<button
											type="button"
											key={id}
											onClick={() => {
												setDecks(
													new Map(decks).set(
														deck,
														cards.map((card, i) => (i === slot ? id : card)),
													),
												);
												setSlot(null);
											}}
										>
											<img alt={"カード" + id} src={cardImage(id)} />
										</button>
									);
								})}
							</div>
							<button type="button" onClick={previous}>
								戻る
							</button>
						</article>
					</div>
				)}
				{step === "confirm" && (
					<div data-popup="">
						<article>
							<strong>確認</strong>フレンドカードを選択せずに開始しますか？
							<footer>
								<button type="button" data-action="" onClick={previous}>
									戻る
								</button>
								<button type="button" data-action="next" onClick={finish}>
									開始
								</button>
							</footer>
						</article>
					</div>
				)}
			</div>
			<StageNavigation back={previous} menu={menu} home={home} />
		</>
	);
}
