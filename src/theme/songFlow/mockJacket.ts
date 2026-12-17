import { musicSelectMissionTokens } from "../musicSelectMissionTokens";
import { cream, ink, white } from "./common";

const colors = musicSelectMissionTokens.colors;
export const mockJacket = {
	"&": {
		background: `repeating-linear-gradient(-38deg,transparent 0 14%,${white}88 14% 16%),radial-gradient(circle at 75% 25%,${white} 0 15%,transparent 15.5%),linear-gradient(140deg,${colors.hard},${colors.expert})`,
		"&[data-jacket='1']": {
			background: `repeating-linear-gradient(90deg,${ink} 0 4%,transparent 4% 96%,${ink} 96% 100%),linear-gradient(150deg,${cream},${white})`,
		},
		"&[data-jacket='2']": {
			background: `radial-gradient(ellipse at 70% 30%,${white} 12%,transparent 12.5%),linear-gradient(35deg,${colors.master},${colors.normal})`,
		},
		"&[data-jacket='3']": {
			background: `repeating-radial-gradient(circle at 20% 80%,${colors.normal} 0 10%,${white} 10% 14%,${colors.active} 14% 26%)`,
		},
		"& span": {
			color: ink,
			paintOrder: "stroke fill",
			WebkitTextStroke: `5px ${white}`,
			fontWeight: 800,
			transform: "rotate(-6deg)",
		},
	},
};
