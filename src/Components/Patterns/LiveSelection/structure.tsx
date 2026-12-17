import { type ReactNode, useEffect, useRef } from "react";
export function LiveDialog({
	children,
	label,
	close,
}: {
	children: ReactNode;
	label: string;
	close: () => void;
}) {
	const ref = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		dialog.showModal();
		return () => dialog.close();
	}, []);
	return (
		<dialog ref={ref} data-live-dialog="" aria-label={label} onCancel={close}>
			{children}
		</dialog>
	);
}
