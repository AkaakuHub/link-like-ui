import { Slider, Stack } from "@mui/material";

export function RhythmGameTimeSliderPreview() {
	return (
		<Stack aria-label="スクショウ時間Slider" role="group" spacing={2}>
			<Slider aria-label="開始位置" color="error" value={0} />
			<Slider aria-label="中間位置" color="error" value={50} />
			<Slider aria-label="終了位置" color="error" value={100} />
		</Stack>
	);
}
