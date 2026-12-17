import type { CSSObject } from "@mui/material/styles";

const iconRects = {
	quest: [448, 373, 130, 127],
	daily: [124, 568, 119, 116],
	grade: [725, 297, 119, 125],
	learning: [370, 786, 131, 82],
	dream: [121, 698, 125, 105],
	grandPrix: [591, 297, 130, 122],
	maintenance: [706, 426, 102, 107],
	locked: [247, 568, 109, 126],
} as const;

function unityRotation(x: number, y: number, z: number, w: number) {
	const angle = 2 * Math.acos(w);
	const length = Math.sin(angle / 2);
	return `rotate3d(${-x / length},${y / length},${-z / length},${angle}rad)`;
}
export const menuTransform = `${unityRotation(0.270455926656723, -0.24846650660037994, 0.07246843725442886, 0.9272897839546204)} scaleY(0.8500000238418579)`;
export const menuIcons: CSSObject = {
	"& [data-emblem]": {
		position: "absolute",
		backgroundImage: 'url("/song-flow/stage-icons.png")',
		transform: `${unityRotation(-0.2804928719997406, 0.21522974967956543, -0.055368393659591675, 0.9337741732597351)} scaleY(1.0880001783370972)`,
	},
	...Object.fromEntries(
		Object.entries(iconRects).map(([name, [x, y, width, height]]) => [
			`& [data-emblem=${name}]`,
			{
				width,
				height,
				backgroundPosition: `${-x}px ${y + height - 1024}px`,
				left:
					(name === "learning" ? 88.3 : name === "maintenance" ? 100.1 : 88) -
					width / 2,
				top:
					(name === "learning" ? 63.2 : name === "maintenance" ? 56.7 : 51.5) -
					height / 2,
			},
		]),
	),
};

export const stageOffsets = {
	quest: [-1350, -4112],
	daily: [1218.5, 4111],
	dream: [4002, 0],
} as const;
export const stageEase = "cubic-bezier(0.333333333333,0,0.666666666667,1)";

export const areaTransform = unityRotation(
	0.2239483743906021,
	-0.2963162064552307,
	0.07168644666671753,
	0.925691545009613,
);
