import type { ReactNode } from "react";
export interface PlayerHeaderProps {
	time: string;
	rank: string;
	rankLabel: string;
	name: string;
	nameLabel: string;
	balance: string;
	artwork: {
		panel: string;
		arrow: string;
		label: string;
		deco: string;
		rank: string;
		battery: string;
		currency: string;
	};
	onRank: () => void;
	onProfile: () => void;
	children?: ReactNode;
}
export function PlayerHeader({
	time,
	rank,
	rankLabel,
	name,
	nameLabel,
	balance,
	artwork,
	onRank,
	onProfile,
	children,
}: PlayerHeaderProps) {
	return (
		<header className="ll-player-header ll-font-ja" data-status="">
			<time>{time}</time>
			<img data-battery="" alt="" src={artwork.battery} />
			{children}
			<div data-profile="">
				<button type="button" data-rank-button="" onClick={onRank}>
					<img src={artwork.rank} alt="" />
					<span>{rankLabel}</span>
					<b>
						<img src={artwork.deco} alt="" />
						{rank}
						<img src={artwork.deco} alt="" />
					</b>
				</button>
				<button type="button" data-user-name="" onClick={onProfile}>
					<img src={artwork.panel} alt="" data-name-panel="" />
					<small>
						<img src={artwork.label} alt={nameLabel} />
					</small>
					<span>{name}</span>
					<img src={artwork.arrow} alt="" data-name-arrow="" />
				</button>
			</div>
			<span data-jewel="">
				<img alt="" src={artwork.currency} />
				{balance}
			</span>
		</header>
	);
}
