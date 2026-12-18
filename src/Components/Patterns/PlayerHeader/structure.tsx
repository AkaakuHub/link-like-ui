import type { ReactNode } from "react";
export interface PlayerHeaderProps {
	time: string;
	rank: string;
	rankLabel: string;
	name: string;
	nameLabel: string;
	balance: string;
	artwork: { rank: string; battery: string; currency: string };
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
					<b>{rank}</b>
				</button>
				<button type="button" data-user-name="" onClick={onProfile}>
					<small>{nameLabel}</small>
					<span>{name}</span>
					<i aria-hidden="true" className="ll-bg-system-gradient" />
				</button>
			</div>
			<span data-jewel="">
				<img alt="" src={artwork.currency} />
				{balance}
			</span>
		</header>
	);
}
