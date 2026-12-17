export function AreaTicket({
	area,
	generation,
	season,
	artwork,
	locked,
	choose,
}: {
	area: number;
	generation: number;
	season: string;
	artwork: string;
	locked: boolean;
	choose: () => void;
}) {
	return (
		<button
			type="button"
			data-area=""
			aria-label={`${generation}期 ${season} エリア ${area}`}
			disabled={locked}
			onClick={choose}
		>
			<span data-paper="" style={{ backgroundImage: `url("${artwork}")` }} />
			<span data-stub="" />
			<span data-season="">{generation}期</span>
			<b>{area}</b>
		</button>
	);
}
