import { type ComponentProps, type ReactNode, useEffect, useRef } from "react";
export function LiveDialog({
	children,
	label,
	close,
	closedby,
	modal = true,
}: {
	children: ReactNode;
	label: string;
	close: () => void;
	modal?: boolean;
	closedby?: ComponentProps<"dialog">["closedby"];
}) {
	const ref = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (modal) dialog.showModal();
		else dialog.show();
		return () => dialog.close();
	}, [modal]);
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
