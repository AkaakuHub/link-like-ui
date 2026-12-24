import { type HTMLAttributes, useLayoutEffect, useRef } from "react";

import { observeElementSize } from "../../System/ElementSize";

type Props = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
	active: boolean;
	children: string;
};

export function ScrollText({ active, children, ...props }: Props) {
	const text = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		const body = text.current;
		const mask = body?.parentElement;
		if (!children || !body || !mask || !active) return;
		let animation: Animation | undefined;
		let previous = 0;
		function measure() {
			if (!body || !mask) return;
			const width = Number.parseFloat(getComputedStyle(body).width);
			const extent =
				width > Number.parseFloat(getComputedStyle(mask).width) ? width : 0;
			if (previous === extent) return;
			previous = extent;
			animation?.cancel();
			if (!extent) return;
			animation = body.animate(
				[{ transform: "translateX(0)" }, { transform: "translateX(-100%)" }],
				{
					delay: 1000,
					duration: extent * 10,
					iterations: Infinity,
				},
			);
		}
		const stop = observeElementSize(body, measure, mask);
		measure();
		return () => {
			stop();
			animation?.cancel();
		};
	}, [active, children]);
	return (
		<span
			{...props}
			style={{
				display: "block",
				whiteSpace: "nowrap",
				overflow: "hidden",
				...props.style,
			}}
		>
			<span
				key={children}
				ref={text}
				style={{ display: "block", width: "max-content" }}
			>
				{children}
			</span>
		</span>
	);
}
