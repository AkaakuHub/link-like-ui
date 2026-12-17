import { Button, Portal, Stack } from "@mui/material";
import { useRef, useState } from "react";
import { RhythmSelect } from "./RhythmSelect";
import { StageFlow } from "./StageFlow";
import type { Mode, Availability, Request } from "./modes";
import type { LiveSelection } from "./RhythmPrepare";
const available: Record<Mode["id"], Availability> = {
	quest: "open",
	daily: "open",
	learning: "open",
	dream: "open",
	grandPrix: "open",
	grade: "open",
};
export function SongFlowPreview() {
	const ref = useRef<HTMLDialogElement>(null);
	const [preview, setPreview] = useState<"show" | "stage" | "disabled">();
	const [selection, setSelection] = useState<string>();
	function open(type: typeof preview) {
		setSelection(undefined);
		setPreview(type);
		ref.current?.showModal();
	}
	const close = () => ref.current?.close();
	function navigate(name: string) {
		setSelection(name);
		close();
	}
	function select({ song, level, deck }: LiveSelection) {
		setSelection(song.title + "　" + level.toUpperCase() + "　デッキ" + deck);
		close();
	}
	function start(request: Request) {
		setSelection([request.mode, ...request.route, "LIVE開始"].join("　"));
		close();
	}
	return (
		<Stack spacing={2}>
			<Button onClick={() => open("show")}>スクショウ楽曲選択</Button>
			<Button onClick={() => open("stage")}>スクステLIVE選択</Button>
			<Button onClick={() => open("disabled")}>スクステ工事中・ロック</Button>
			{selection && <output>{selection}</output>}
			<Portal>
				<dialog
					ref={ref}
					data-song-flow=""
					aria-label={preview === "show" ? "楽曲選択" : "LIVE選択"}
					onClose={() => setPreview(undefined)}
				>
					{preview === "show" ? (
						<RhythmSelect
							close={close}
							onConfirm={select}
							onNavigate={(name) => {
								setSelection(name);
								close();
							}}
						/>
					) : (
						preview && (
							<StageFlow
								navigate={navigate}
								close={close}
								start={start}
								availability={
									preview === "disabled"
										? { ...available, quest: "maintenance", daily: "locked" }
										: available
								}
							/>
						)
					)}
				</dialog>
			</Portal>
		</Stack>
	);
}
