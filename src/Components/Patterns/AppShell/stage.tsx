import type { ReactNode } from "react";

export interface HomeStageProps {
	header: ReactNode;
	scene: ReactNode;
	actions?: ReactNode;
}

export function HomeStage({ header, scene, actions }: HomeStageProps) {
	return (
		<div className="absolute inset-x-0 top-0 bottom-(--ll-home-dock-height) grid grid-rows-[auto_minmax(0,1fr)]">
			{header}
			<div className="relative isolate overflow-hidden">
				{scene}
				{actions && <div className="ll-home-actions">{actions}</div>}
			</div>
		</div>
	);
}
