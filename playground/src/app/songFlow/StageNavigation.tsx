import { BottomNavigation, BottomNavigationAction } from "@mui/material";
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
		<BottomNavigation value={null}>
			<BottomNavigationAction
				aria-label="戻る"
				icon={<span />}
				label="戻る"
				onClick={back}
			/>
			<BottomNavigationAction
				aria-label="メニュー"
				icon={<span />}
				label="メニュー"
				onClick={menu}
			/>
			<BottomNavigationAction
				aria-label="ホーム"
				icon={<span />}
				label="ホーム"
				onClick={home}
			/>
		</BottomNavigation>
	);
}
