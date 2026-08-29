import { loadingCircleImage, loadingStarImage } from "./loadingImages";

const LINK_LIKE_LOADING_CIRCLE_COUNT = 8;
const LINK_LIKE_LOADING_RADIUS = 80;
const LINK_LIKE_LOADING_CIRCLE_DIAMETER = 58;
const LINK_LIKE_LOADING_DURATION_SECONDS = 1;
const LINK_LIKE_LOADING_STAR_DIAMETER = 64;
const OUT_QUAD_SPLINE =
	"0.3333333333333333 0.6666666666666666 0.6666666666666666 1";
const IN_QUAD_SPLINE =
	"0.3333333333333333 0 0.6666666666666666 0.3333333333333333";

interface LoadingCircle {
	x: number;
	y: number;
	delaySeconds: number;
}

export function createLoadingFadeAnimation() {
	return {
		values: "1;0;1",
		durationSeconds: LINK_LIKE_LOADING_DURATION_SECONDS * 2,
		keyTimes: "0;0.5;1",
		keySplines: `${OUT_QUAD_SPLINE};${IN_QUAD_SPLINE}`,
	};
}

export function createLoadingCircles(): LoadingCircle[] {
	return Array.from({ length: LINK_LIKE_LOADING_CIRCLE_COUNT }, (_, index) => {
		const angle = (-2 * Math.PI * index) / LINK_LIKE_LOADING_CIRCLE_COUNT;

		return {
			x: Math.sin(angle) * LINK_LIKE_LOADING_RADIUS,
			y: Math.cos(angle) * LINK_LIKE_LOADING_RADIUS,
			delaySeconds: index / LINK_LIKE_LOADING_CIRCLE_COUNT,
		};
	});
}

export function createLoadingIndicatorSvg(): string {
	const extent =
		(LINK_LIKE_LOADING_RADIUS + LINK_LIKE_LOADING_CIRCLE_DIAMETER / 2) * 2;
	const center = extent / 2;
	const circleRadius = LINK_LIKE_LOADING_CIRCLE_DIAMETER / 2;
	const fade = createLoadingFadeAnimation();
	const circles = createLoadingCircles()
		.map(
			(circle) =>
				`<image href="${loadingCircleImage}" x="${center - circle.x - circleRadius}" y="${center - circle.y - circleRadius}" width="${LINK_LIKE_LOADING_CIRCLE_DIAMETER}" height="${LINK_LIKE_LOADING_CIRCLE_DIAMETER}"><animate attributeName="opacity" values="${fade.values}" dur="${fade.durationSeconds}s" begin="${circle.delaySeconds}s" calcMode="spline" keyTimes="${fade.keyTimes}" keySplines="${fade.keySplines}" repeatCount="indefinite"/></image>`,
		)
		.join("");
	const starOffset = (extent - LINK_LIKE_LOADING_STAR_DIAMETER) / 2;
	const star = `<image href="${loadingStarImage}" x="${starOffset}" y="${starOffset}" width="${LINK_LIKE_LOADING_STAR_DIAMETER}" height="${LINK_LIKE_LOADING_STAR_DIAMETER}"/>`;

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${extent} ${extent}">${circles}${star}</svg>`;
}
