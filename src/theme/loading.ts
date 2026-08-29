import { loadingCircleImage, loadingStarImage } from "./loadingImages";

export const LINK_LIKE_LOADING_CIRCLE_COUNT = 8;
export const LINK_LIKE_LOADING_RADIUS = 80;
export const LINK_LIKE_LOADING_CIRCLE_DIAMETER = 58;
export const LINK_LIKE_LOADING_DURATION_SECONDS = 1;
const LINK_LIKE_LOADING_STAR_DIAMETER = 64;

export interface LoadingCircle {
	x: number;
	y: number;
	delaySeconds: number;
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
	const fullFadeDuration = LINK_LIKE_LOADING_DURATION_SECONDS * 2;
	const circles = createLoadingCircles()
		.map(
			(circle) =>
				`<image href="${loadingCircleImage}" x="${center - circle.x - circleRadius}" y="${center - circle.y - circleRadius}" width="${LINK_LIKE_LOADING_CIRCLE_DIAMETER}" height="${LINK_LIKE_LOADING_CIRCLE_DIAMETER}"><animate attributeName="opacity" values="1;0;1" dur="${fullFadeDuration}s" begin="${circle.delaySeconds}s" repeatCount="indefinite"/></image>`,
		)
		.join("");
	const starOffset = (extent - LINK_LIKE_LOADING_STAR_DIAMETER) / 2;
	const star = `<image href="${loadingStarImage}" x="${starOffset}" y="${starOffset}" width="${LINK_LIKE_LOADING_STAR_DIAMETER}" height="${LINK_LIKE_LOADING_STAR_DIAMETER}"/>`;

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${extent} ${extent}">${circles}${star}</svg>`;
}
