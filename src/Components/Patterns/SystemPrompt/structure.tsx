import { Button } from "../../System/Button";
import {
	SystemModal,
	SystemModalContent,
	SystemModalDescription,
	SystemModalTitle,
} from "../../System/SystemModal";

export interface SystemPromptProps {
	title: string;
	message: string;
	accept: { label: string; onClick: () => void; disabled?: boolean };
	cancel?:
		| undefined
		| {
				label: string;
				onClick: () => void;
				variant?: "primary" | "secondary";
		  };
}
export function SystemPrompt({
	title,
	message,
	accept,
	cancel,
}: SystemPromptProps) {
	return (
		<SystemModal
			open
			onOpenChange={(open) => {
				if (!open) cancel?.onClick();
			}}
		>
			<SystemModalContent
				className="ll-system-prompt"
				overlayClassName="ll-prompt-overlay"
				data-system-prompt=""
			>
				<SystemModalTitle className="ll-bg-system-gradient">
					{title}
				</SystemModalTitle>
				<SystemModalDescription>{message}</SystemModalDescription>
				<footer>
					{cancel && (
						<Button
							type="button"
							size="popup"
							onClick={cancel.onClick}
							variant={cancel.variant ?? "secondary"}
						>
							{cancel.label}
						</Button>
					)}
					<Button
						type="button"
						size="popup"
						disabled={accept.disabled}
						onClick={accept.onClick}
					>
						{accept.label}
					</Button>
				</footer>
			</SystemModalContent>
		</SystemModal>
	);
}
