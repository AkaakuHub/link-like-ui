import { HomeLayoutDock } from "../../../../src/Components/Patterns/AppShell/Dock";
export function StageNavigation({
	back,
	menu,
	home,
}: {
	back: () => void;
	menu: () => void;
	home: () => void;
}) {
	return (
		<HomeLayoutDock
			canGoBack
			homeAction={{ ariaLabel: "ホーム", label: "ホーム" }}
			hasMenuNotification={false}
			isMenuOpen={false}
			onBack={back}
			onGoHome={home}
			onToggleMenu={menu}
		/>
	);
}
