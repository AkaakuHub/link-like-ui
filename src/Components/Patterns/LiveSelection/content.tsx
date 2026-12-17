import { ScrollArea } from "../../System/ScrollArea";
import { LiveDialog } from "./structure";
export type DetailCard = {
	empty: boolean;
	image?: string;
	smile: number;
	pure: number;
	cool: number;
	mental: number;
	description: string;
};
export function DeckDetailDialog({
	cards,
	close,
}: {
	cards: DetailCard[];
	close: () => void;
}) {
	return (
		<LiveDialog label="デッキ詳細" close={close}>
			<ScrollArea data-skill-list="">
				<ol>
					{cards.map((card, i) => (
						<li key={card.image ?? `empty-${i + 1}`}>
							<b>{i + 1}</b>
							{card.image ? (
								<img src={card.image} alt="" />
							) : (
								<i data-empty-card="" />
							)}
							<div>
								<strong>スキル</strong>
								{(["smile", "pure", "cool", "mental"] as const).map((k) => (
									<span key={k} data-attribute={k}>
										{card[k]}
									</span>
								))}
								<p>{card.description}</p>
							</div>
						</li>
					))}
				</ol>
			</ScrollArea>
			<button
				type="button"
				data-rhythm-game=""
				data-cancel=""
				aria-label="デッキ詳細を閉じる"
				onClick={close}
			>
				閉じる
			</button>
		</LiveDialog>
	);
}
export function ConsumePointDialog({
	rate,
	setRate,
	close,
}: {
	rate: number;
	setRate: (rate: number) => void;
	close: () => void;
}) {
	const multiplier = Math.max(1, rate * 5);
	return (
		<LiveDialog label="消費プレイPt.設定" close={close}>
			<section data-point-panel="">
				<button type="button" data-close="" aria-label="閉じる" onClick={close}>
					×
				</button>
				<h2>消費するプレイPt.を設定できます。</h2>
				<p>消費量は0〜100まで設定可能です。</p>
				<div data-stepper="">
					<button
						type="button"
						aria-label="最小"
						disabled={rate === 0}
						onClick={() => setRate(0)}
					>
						≪
					</button>
					<button
						type="button"
						disabled={rate === 0}
						onClick={() => setRate(rate - 1)}
					>
						-10
					</button>
					<output>{rate * 10}</output>
					<button
						type="button"
						disabled={rate === 10}
						onClick={() => setRate(rate + 1)}
					>
						+10
					</button>
					<button
						type="button"
						aria-label="最大"
						disabled={rate === 10}
						onClick={() => setRate(10)}
					>
						≫
					</button>
				</div>
				<strong>プライズ獲得量　{multiplier}倍</strong>
				{rate === 0 && (
					<small>
						※LIVEをクリア出来なかった場合、一部プライズを獲得できません。
					</small>
				)}
				<button
					type="button"
					data-rhythm-game=""
					data-cancel=""
					onClick={close}
				>
					閉じる
				</button>
			</section>
		</LiveDialog>
	);
}
