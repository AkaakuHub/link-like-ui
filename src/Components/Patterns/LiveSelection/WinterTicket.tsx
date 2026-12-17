export function WinterTicket({
	area,
	choose,
}: {
	area: number;
	choose: (id: number) => void;
}) {
	return (
		<button
			type="button"
			data-area=""
			aria-label={`エリア ${area}`}
			onClick={() => choose(area)}
		>
			<span data-paper="">
				{[1, 2, 3, 4].map((id) => (
					<span data-flake="" key={id}>
						<i />
						<i />
						<i />
					</span>
				))}
			</span>
			<span data-stub="" />
			<span data-season="">103期</span>
			<span data-chevrons="">
				{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((id) => (
					<i key={id} />
				))}
			</span>
			<strong>WINTER</strong>
			<b>{area}</b>
			<span data-plane="" />
			<span data-route="" />
			<span data-pin="" />
			<span data-pin="" />
		</button>
	);
}
