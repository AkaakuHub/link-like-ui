import {
	type ComponentPropsWithRef,
	type HTMLAttributes,
	type PointerEvent as ReactPointerEvent,
	useCallback,
	useEffect,
	useRef,
} from "react";
import { cn } from "../../../utils";
import { observeElementSize } from "../ElementSize";

const MIN_THUMB_HEIGHT = 20;

type ScrollAreaProps = HTMLAttributes<HTMLDivElement> & {
	scrollableNodeProps?: Pick<
		ComponentPropsWithRef<"div">,
		"className" | "onScroll" | "ref" | "style"
	>;
};

export function ScrollArea({
	children,
	className,
	scrollableNodeProps,
	...props
}: ScrollAreaProps) {
	const viewportRef = useRef<HTMLDivElement | null>(null);
	const contentRef = useRef<HTMLDivElement | null>(null);
	const trackRef = useRef<HTMLDivElement | null>(null);
	const thumbRef = useRef<HTMLDivElement | null>(null);
	const dragRef = useRef<{
		maxScroll: number;
		maxThumbOffset: number;
		pointerId: number;
		startScrollTop: number;
		startY: number;
	} | null>(null);

	const externalRef = scrollableNodeProps?.ref;
	const setViewportRef = useCallback(
		(node: HTMLDivElement | null) => {
			viewportRef.current = node;
			if (typeof externalRef === "function") {
				externalRef(node);
			} else if (externalRef) {
				externalRef.current = node;
			}
		},
		[externalRef],
	);

	useEffect(() => {
		const viewport = viewportRef.current;
		const content = contentRef.current;
		const track = trackRef.current;
		const thumb = thumbRef.current;
		if (!viewport || !content || !track || !thumb) return;

		let frame = 0;
		const update = () => {
			frame = 0;
			const clientHeight = viewport.clientHeight;
			const scrollHeight = viewport.scrollHeight;
			const scrollTop = viewport.scrollTop;
			const trackHeight = track.clientHeight;

			const maxScroll = scrollHeight - clientHeight;
			if (maxScroll <= 1 || trackHeight <= 0) {
				track.style.visibility = "hidden";
				return;
			}

			const thumbHeight = Math.min(
				trackHeight,
				Math.max(MIN_THUMB_HEIGHT, (clientHeight / scrollHeight) * trackHeight),
			);
			const maxThumbOffset = trackHeight - thumbHeight;
			const thumbOffset =
				maxThumbOffset > 0
					? Math.min(
							maxThumbOffset,
							Math.max(0, (scrollTop / maxScroll) * maxThumbOffset),
						)
					: 0;

			track.style.visibility = "visible";
			thumb.style.height = `${thumbHeight}px`;
			thumb.style.transform = `translate3d(0, ${thumbOffset}px, 0)`;
		};

		const schedule = () => {
			if (!frame) {
				frame = requestAnimationFrame(update);
			}
		};

		viewport.addEventListener("scroll", schedule, { passive: true });
		const stopObserve = observeElementSize(viewport, schedule, content);
		schedule();

		return () => {
			if (frame) {
				cancelAnimationFrame(frame);
			}
			viewport.removeEventListener("scroll", schedule);
			stopObserve();
		};
	}, []);

	const handleThumbPointerDown = useCallback(
		(event: ReactPointerEvent<HTMLDivElement>) => {
			if (event.button !== 0) return;
			const viewport = viewportRef.current;
			const track = trackRef.current;
			const thumb = thumbRef.current;
			if (!viewport || !track || !thumb) return;

			const maxScroll = viewport.scrollHeight - viewport.clientHeight;
			const maxThumbOffset = track.clientHeight - thumb.clientHeight;
			if (maxScroll <= 1 || maxThumbOffset <= 0) return;

			event.preventDefault();
			thumb.setPointerCapture(event.pointerId);
			dragRef.current = {
				maxScroll,
				maxThumbOffset,
				pointerId: event.pointerId,
				startScrollTop: viewport.scrollTop,
				startY: event.clientY,
			};
		},
		[],
	);

	const handleThumbPointerMove = useCallback(
		(event: ReactPointerEvent<HTMLDivElement>) => {
			const drag = dragRef.current;
			const viewport = viewportRef.current;
			if (!drag || drag.pointerId !== event.pointerId || !viewport) return;

			const deltaY = event.clientY - drag.startY;
			viewport.scrollTop =
				drag.startScrollTop + (deltaY / drag.maxThumbOffset) * drag.maxScroll;
		},
		[],
	);

	const handleThumbPointerUp = useCallback(
		(event: ReactPointerEvent<HTMLDivElement>) => {
			const drag = dragRef.current;
			if (!drag || drag.pointerId !== event.pointerId) return;
			dragRef.current = null;
			if (event.currentTarget.hasPointerCapture(event.pointerId)) {
				event.currentTarget.releasePointerCapture(event.pointerId);
			}
		},
		[],
	);

	return (
		<div {...props} className={cn("ll-system-modal-scrollbar", className)}>
			<div className="simplebar-wrapper">
				<div
					ref={setViewportRef}
					onScroll={scrollableNodeProps?.onScroll}
					style={scrollableNodeProps?.style}
					className={cn(
						"simplebar-content-wrapper",
						scrollableNodeProps?.className,
					)}
				>
					<div ref={contentRef} className="simplebar-content">
						{children}
					</div>
				</div>
			</div>
			<div
				ref={trackRef}
				className="simplebar-track simplebar-vertical"
				style={{ visibility: "hidden" }}
			>
				<div
					ref={thumbRef}
					className="simplebar-scrollbar"
					onPointerDown={handleThumbPointerDown}
					onPointerMove={handleThumbPointerMove}
					onPointerUp={handleThumbPointerUp}
					onPointerCancel={handleThumbPointerUp}
				/>
			</div>
		</div>
	);
}
