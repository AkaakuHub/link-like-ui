import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
	homeMenuEnterAnimationClass,
	homeMenuExitAnimationClass,
} from "../animation";
import { LayoutTileBadge } from "../Badge";
import type {
	LayoutTileIllustrationDefinition,
	LayoutTileSubmenuDefinition,
} from "../content";
import { LayoutQuickTile } from "./quickTile";
import {
	LayoutGrid,
	LayoutImageBanner,
	LayoutImageBannerMedia,
	LayoutSheet,
	LayoutSheetStack,
	type LayoutTileColumnSpan,
	type LayoutTileDisabledState,
	type LayoutTileRowSpan,
} from "./structure";

export interface LayoutBannerDefinition {
	alt: string;
	badge?: string;
	id: string;
	onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
	src: string;
}

export interface LayoutTileDefinition {
	badge?: string;
	colSpan: LayoutTileColumnSpan;
	disabledState?: LayoutTileDisabledState | undefined;
	id: string;
	illustration?: LayoutTileIllustrationDefinition;
	label: string;
	onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
	pageId?: string;
	rowSpan: LayoutTileRowSpan;
	submenu?: LayoutTileSubmenuDefinition;
}

interface HomeLayoutSheetProps {
	featuredLinks?: ReactNode;
	isMenuOpen: boolean;
	isMenuVisible: boolean;
	onBannerClick: () => void;
	menuTiles: LayoutTileDefinition[];
	onGoToPage: (pageId: string) => void;
	onOpenSubmenu: (tileId: string) => void;
	topBanners: LayoutBannerDefinition[];
}

export function HomeLayoutSheet({
	featuredLinks,
	isMenuOpen,
	isMenuVisible,
	onBannerClick,
	menuTiles,
	onGoToPage,
	onOpenSubmenu,
	topBanners,
}: HomeLayoutSheetProps) {
	if (!isMenuVisible) {
		return null;
	}

	return (
		<LayoutSheet
			role="dialog"
			onClickCapture={(event) => {
				if (
					event.target instanceof Element &&
					event.target.closest("a[href]") &&
					!event.metaKey &&
					!event.ctrlKey &&
					!event.shiftKey &&
					!event.altKey
				)
					onBannerClick();
			}}
			inert={!isMenuOpen}
			data-featured={featuredLinks ? "" : undefined}
			aria-modal="true"
			aria-hidden={!isMenuOpen}
			className={
				isMenuOpen
					? homeMenuEnterAnimationClass
					: `pointer-events-none ${homeMenuExitAnimationClass}`
			}
		>
			<LayoutSheetStack className={featuredLinks ? "ll-home-columns" : ""}>
				{featuredLinks && (
					<div className="ll-home-features">{featuredLinks}</div>
				)}
				{topBanners.map((banner) => (
					<LayoutImageBanner
						key={banner.id}
						aria-label={banner.alt}
						{...(banner.onClick
							? {
									onClick: (event) => {
										banner.onClick?.(event);
										onBannerClick();
									},
								}
							: {})}
					>
						<LayoutImageBannerMedia alt={banner.alt} src={banner.src} />
						{banner.badge ? (
							<div className="pointer-events-none absolute -top-3 right-0 z-10">
								<LayoutTileBadge>{banner.badge}</LayoutTileBadge>
							</div>
						) : null}
					</LayoutImageBanner>
				))}
				<LayoutGrid>
					{menuTiles.map((tile) => (
						<LayoutQuickTile
							key={tile.id}
							colSpan={tile.colSpan}
							hideLabel={tile.illustration?.kind === "cluster"}
							label={tile.label}
							rowSpan={tile.rowSpan}
							disabledState={tile.disabledState ?? "none"}
							{...(tile.badge ? { badge: tile.badge } : {})}
							{...(tile.illustration?.kind === "cluster"
								? {
										className:
											"ll-glass-surface border-ll-white/48 p-[0.16rem] shadow-[0_0_12px_3px_color-mix(in_srgb,var(--color-ll-gray)_10%,transparent)]",
										clusterClassName:
											"aspect-square h-full w-full place-self-center gap-[5%] p-[6%]",
										clusterIconClassName: "h-[76%] w-[76%]",
										clusterItemClassName:
											"ll-shadow-icon-tile rounded-[22%] bg-ll-white/92",
										contentClassName: "h-full w-full justify-center gap-0 pt-0",
										illustrationFrameClassName:
											"aspect-square h-full w-full max-h-full max-w-full place-self-center",
									}
								: {})}
							{...(tile.illustration
								? { illustration: tile.illustration }
								: {})}
							onClick={(event) => {
								if (tile.submenu) {
									onOpenSubmenu(tile.id);
									return;
								}

								if (tile.pageId) {
									onGoToPage(tile.pageId);
									return;
								}

								tile.onClick?.(event);
							}}
						/>
					))}
				</LayoutGrid>
			</LayoutSheetStack>
		</LayoutSheet>
	);
}
