export const names = new Map([
	[1031, "日野下花帆"],
	[1032, "村野さやか"],
	[1033, "大沢瑠璃乃"],
	[1021, "乙宗梢"],
	[1022, "夕霧綴理"],
	[1023, "藤島慈"],
]);
export const members = Array.from(names.keys());
export function cardImage(card: number) {
	return `/song-flow/image_card_middle_vertical_${card}0.png`;
}
export function MemberCard({
	card,
	select,
	selected,
	disabled,
}: {
	card: number;
	select: () => void;
	selected: boolean;
	disabled: boolean;
}) {
	const member = Math.floor(card / 1000);
	return (
		<button
			type="button"
			data-member={member}
			onClick={select}
			aria-pressed={selected}
			disabled={disabled}
		>
			<img
				alt=""
				data-portrait=""
				src={`/song-flow/image_deck_frame_chara_${card}.png`}
			/>
			<strong>{names.get(member)}</strong>
			<img alt="" data-main="" src={cardImage(card)} />
			<small>MAIN</small>
			<span data-side-slots="">
				<span>＋</span>
				<span>＋</span>
			</span>
		</button>
	);
}
