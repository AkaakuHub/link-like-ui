import { type ReactNode, useEffect, useRef, useState } from "react";
import { homeMenuCloseAnimationDurationMs } from "../animation";

export function MenuSheet({
	open,
	onClose,
	children,
}: {
	open: boolean;
	onClose: () => void;
	children: ReactNode;
}) {
	const [mounted, setMounted] = useState(open);
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (open) {
			setMounted(true);
			return;
		}
		const id = window.setTimeout(
			() => setMounted(false),
			homeMenuCloseAnimationDurationMs,
		);
		return () => window.clearTimeout(id);
	}, [open]);
	useEffect(() => {
		if (!open || !mounted) return;
		const before = document.activeElement;
		ref.current?.focus({ preventScroll: true });
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
			}
		};
		document.addEventListener("keydown", handleEscape);
		return () => {
			document.removeEventListener("keydown", handleEscape);
			if (before instanceof HTMLElement) before.focus({ preventScroll: true });
		};
	}, [mounted, open, onClose]);
	if (!mounted) return null;
	return (
		<div data-menu-sheet="" inert={!open}>
			<button
				type="button"
				aria-label="メニューを閉じる"
				data-sheet-shade=""
				className={open ? "ll-home-dim" : "ll-home-clear"}
				onClick={onClose}
			/>
			<div
				ref={ref}
				role="dialog"
				aria-modal="true"
				aria-label="メニュー"
				tabIndex={-1}
				data-sheet-surface=""
				className={open ? "ll-home-enter" : "ll-home-exit"}
			>
				{children}
			</div>
		</div>
	);
}
