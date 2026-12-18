import { type ComponentProps, type ReactNode, useEffect, useRef } from "react";
export function LiveDialog({
	children,
	label,
	close,
	closedby,
}: {
	children: ReactNode;
	label: string;
	close: () => void;
	closedby?: ComponentProps<"dialog">["closedby"];
}) {
	const ref = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		dialog.showModal();
		return () => dialog.close();
	}, []);
	return (
		<dialog
			ref={ref}
			data-live-dialog=""
			aria-label={label}
			onCancel={close}
			closedby={closedby}
		>
			{children}
		</dialog>
	);
}
