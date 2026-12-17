import { useEffect, useState } from "react";
const clock = new Intl.DateTimeFormat("ja-JP", {
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23",
});
export function StageHeader({ title }: { title: string | undefined }) {
	const [time, setTime] = useState(() => clock.format(new Date()));
	useEffect(() => {
		const id = window.setInterval(
			() => setTime(clock.format(new Date())),
			1000,
		);
		return () => window.clearInterval(id);
	}, []);
	return (
		<>
			<header data-status="">
				<time>{time}</time>
				<div data-profile="">
					<strong>
						Chapter Rank<b>D</b>
					</strong>
					<span data-user-name="">プレイヤー</span>
				</div>
				<span data-jewel="">0</span>
			</header>
			{title && <header data-stage-title="">{title}</header>}
			<div data-points="">
				<i />
				<span>プレイPt.　100/100</span>
				<b />
				<em>＋</em>
			</div>
		</>
	);
}
