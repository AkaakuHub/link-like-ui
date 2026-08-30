type CubicCurveKey = {
	time: number;
	coefficients: readonly [number, number, number, number];
};
type CubicCurve = readonly [CubicCurveKey, ...CubicCurveKey[]];

const startDuration = 5.166666507720947;

const curve = (
	initialValue: number,
	keys: readonly CubicCurveKey[],
): CubicCurve => [{ time: 0, coefficients: [0, 0, 0, initialValue] }, ...keys];

export const evolutionStillCurves = {
	afterCardScale: curve(1.649999976158142, [
		{
			time: 2.8333332538604736,
			coefficients: [
				2.688206195831299, -3.4452857971191406, 0.24709923565387726,
				1.649999976158142,
			],
		},
		{
			time: 3.5,
			coefficients: [
				-0.029449237510561943, 0.10454199463129044, -0.14866308867931366,
				1.0800000429153442,
			],
		},
		{ time: 4.75, coefficients: [0, 0, 0, 1] },
	]),
	beforeCardOpacity: curve(1, [
		{ time: 2.5, coefficients: [3456.010009765625, -432.0008239746094, 0, 1] },
		{ time: 2.5833332538604736, coefficients: [0, 0, 0, 0] },
	]),
	beforeWhiteOpacity: curve(0, [
		{
			time: 0.6000000238418579,
			coefficients: [-69.12005615234375, 8.64000415802002, 0, 0],
		},
		{
			time: 0.6833333373069763,
			coefficients: [
				0.10142751783132553, -0.11157026886940002, 0, 0.019999999552965164,
			],
		},
		{
			time: 1.4166666269302368,
			coefficients: [-1.5730539560317993, 2.556212902069092, 0, 0],
		},
		{ time: 2.5, coefficients: [16, -12, 0, 1] },
		{ time: 3, coefficients: [0, 0, 0, 0] },
	]),
	afterWhiteOpacity: curve(1, [
		{ time: 1.1833332777023315, coefficients: [0, 0, 0, 1] },
		{
			time: 2.5,
			coefficients: [
				11.347963333129883, -7.829631805419922, -0.7221744656562805, 1,
			],
		},
		{
			time: 3,
			coefficients: [
				-169.32888793945312, 40.21519088745117, 0.7638106942176819,
				0.10000000149011612,
			],
		},
		{
			time: 3.1666667461395264,
			coefficients: [
				-0.3954850733280182, 1.333065152168274, -1.4732023477554321,
				0.5604603290557861,
			],
		},
		{ time: 4.75, coefficients: [0, 0, 0, 0] },
	]),
	afterBlackOpacity: curve(0, [
		{
			time: 3.5,
			coefficients: [
				47.47757339477539, -6.224972248077393, 0.3186728060245514, 0,
			],
		},
		{
			time: 3.6666667461395264,
			coefficients: [
				-0.03557471185922623, 0.1511685699224472, -0.21337643265724182,
				0.10000000149011612,
			],
		},
		{ time: startDuration, coefficients: [0, 0, 0, 0] },
	]),
	beginningSphereScale: curve(2, [
		{
			time: 0.5166666507720947,
			coefficients: [-8.230453491210938, 11.111111640930176, 0, 2],
		},
		{
			time: 1.4166666269302368,
			coefficients: [0.15170373022556305, -0.8533334732055664, 0, 5],
		},
		{ time: startDuration, coefficients: [0, 0, 0, 1] },
	]),
	beginningSphereOpacity: curve(0, [
		{
			time: 0.5166666507720947,
			coefficients: [-12.800000190734863, 4.800000190734863, 0, 0],
		},
		{
			time: 0.7666666507720947,
			coefficients: [
				0.7282658219337463, -0.7100592255592346, 0, 0.10000000149011612,
			],
		},
		{ time: 1.4166666269302368, coefficients: [0, 0, 0, 0] },
	]),
	resultSphereOneScale: curve(2, [
		{
			time: 3.1666667461395264,
			coefficients: [
				8.35372257232666, -15.005627632141113, 10.144384384155273, 2,
			],
		},
		{ time: 4.25, coefficients: [0, 0, 0, 6] },
	]),
	resultSphereOneOpacity: curve(0, [
		{
			time: 3.1666667461395264,
			coefficients: [-32.4000244140625, 16.200008392333984, 0, 0],
		},
		{
			time: 3.5,
			coefficients: [
				-1.007814884185791, -0.31080564856529236, 0, 0.6000000238418579,
			],
		},
		{ time: 4.25, coefficients: [0, 0, 0, 0] },
	]),
	resultSphereTwoScale: curve(1, [
		{ time: 3.25, coefficients: [-17.3035888671875, 28.118335723876953, 0, 1] },
		{ time: 4.333333492279053, coefficients: [0, 0, 0, 12] },
	]),
	resultSphereTwoOpacity: curve(0, [
		{ time: 3.25, coefficients: [-32.4000244140625, 16.200008392333984, 0, 0] },
		{
			time: 3.5833332538604736,
			coefficients: [
				-0.9927160739898682, -0.3221287131309509, 0, 0.6000000238418579,
			],
		},
		{ time: 4.333333492279053, coefficients: [0, 0, 0, 0] },
	]),
} as const;

export function evaluateEvolutionStillCurve(keys: CubicCurve, time: number) {
	const boundedTime = Math.min(Math.max(time, 0), startDuration);
	let key = keys[0];
	for (const candidate of keys) {
		if (candidate.time > boundedTime) break;
		key = candidate;
	}
	const elapsed = boundedTime - key.time;
	const [cubic, quadratic, linear, value] = key.coefficients;
	return ((cubic * elapsed + quadratic) * elapsed + linear) * elapsed + value;
}

export function createEvolutionStillOpacityKeyframes(keys: CubicCurve) {
	return createEvolutionStillKeyframes(keys, (value) => ({ opacity: value }));
}

export function createEvolutionStillScaleKeyframes(keys: CubicCurve) {
	return createEvolutionStillKeyframes(keys, (value) => ({
		transform: `scale(${value})`,
	}));
}

function createEvolutionStillKeyframes<T>(
	keys: CubicCurve,
	project: (value: number) => T,
) {
	const keyframes: Record<string, T> = {};
	for (let frame = 0; frame <= 310; frame += 1) {
		const time = frame / 60;
		keyframes[`${(time / startDuration) * 100}%`] = project(
			evaluateEvolutionStillCurve(keys, time),
		);
	}
	return keyframes;
}
