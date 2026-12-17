import { SongFlowPreview } from "./songFlow";
import { useState } from "react";
import { HomeScreen } from "../../../src/Components/Patterns/AppShell";
import { Button } from "../../../src/Components/System/Button";
import { LoadingOverlay } from "../../../src/Components/System/Loading";
import { FilterModalPreview } from "./FilterModalPreview";
import { FormModalPreview } from "./FormModalPreview";
import { InfoModalPreview } from "./InfoModalPreview";
import { NoticeModalPreview } from "./NoticeModalPreview";
import { PanelModalPreview } from "./PanelModalPreview";
import { PreviewToolbar } from "./PreviewToolbar";
import { SoundModalPreview } from "./SoundModalPreview";
import { TableModalPreview } from "./TableModalPreview";
import { TextModalPreview } from "./TextModalPreview";

export function ComponentsPreview() {
	const [isLoadingVisible, setIsLoadingVisible] = useState<boolean>(false);

	if (globalThis.location.search === "?stage") {
		return (
			<HomeScreen
				banners={[]}
				featuredLinks={<a href="/">Example</a>}
				menuItems={[{ label: "Example", onClick: () => globalThis.history.back() }]}
				stage={{
					header: <header>Home</header>,
					scene: <div />,
					actions: <Button onClick={() => globalThis.history.back()}>Back</Button>,
				}}
			/>
		);
	}

	return (
		<main className="grid min-h-screen place-items-center bg-ll-white p-6">
			<PreviewToolbar
				isLoadingVisible={isLoadingVisible}
				onToggleLoading={() => {
					setIsLoadingVisible((previous) => !previous);
				}}
			/>
			<a href="?stage">Home stage</a>
			<SongFlowPreview />
			<PanelModalPreview />
			<SoundModalPreview />
			<InfoModalPreview />
			<FilterModalPreview />
			<FormModalPreview />
			<NoticeModalPreview />
			<TableModalPreview />
			<TextModalPreview />
			{isLoadingVisible ? <LoadingOverlay /> : null}
		</main>
	);
}
