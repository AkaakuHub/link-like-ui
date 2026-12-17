import { modes, type Mode, type Availability } from "./modes";
export function StageMenu({
	navigate,
	select,
	availability,
}: {
	navigate: (action: string) => void;
	select: (mode: Mode) => void;
	availability: Record<Mode["id"], Availability>;
}) {
	return (
		<div data-modes="">
			<div data-stage-logo="" />
			<div data-stage-next="" />
			{modes.map((mode) => {
				const status = availability[mode.id];
				return (
					<button
						type="button"
						data-mode={mode.id}
						key={mode.id}
						disabled={status !== "open"}
						onClick={() => select(mode)}
					>
						<i data-emblem={status === "open" ? mode.id : status} />
						{mode.name}
						{status !== "open" && (
							<span data-lock="">
								<span>{status === "maintenance" ? "工事中" : "ロック中"}</span>
							</span>
						)}
					</button>
				);
			})}
			<button
				type="button"
				data-prep="training"
				onClick={() => navigate("育成")}
			>
				育成
			</button>
			<button
				type="button"
				data-prep="formation"
				onClick={() => navigate("編成")}
			>
				編成
			</button>
		</div>
	);
}
