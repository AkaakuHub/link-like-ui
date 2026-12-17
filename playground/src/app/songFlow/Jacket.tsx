import { Box } from "@mui/material";
import { mockJacket } from "../../../../src/theme/songFlow/mockJacket";
import type { Song } from "./songs";
export function Jacket({ song }: { song: Pick<Song, "id" | "title"> }) {
	return (
		<Box
			component="span"
			sx={mockJacket}
			data-jacket={song.id % 4}
			aria-hidden="true"
		>
			<span>{song.title}</span>
		</Box>
	);
}
