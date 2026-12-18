import { useState } from "react";
import { HomeScreen } from "../../../src/Components/Patterns/AppShell";
import {PlayerHeader} from "../../../src/Components/Patterns/PlayerHeader";
import {SystemPrompt} from "../../../src/Components/Patterns/SystemPrompt";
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
	const [prompt,showPrompt]=useState<1|2>();
const close=()=>showPrompt(undefined);
const sample="/assets/images/600x150.png";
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
			<PlayerHeader rank="B" rankLabel="Rank" name="Example" nameLabel="NAME" balance="100" time="12:00" artwork={{rank:sample,currency:sample,battery:sample,panel:sample,arrow:sample,label:sample,deco:sample}} onRank={()=>showPrompt(1)} onProfile={()=>showPrompt(2)}/>
<Button onClick={()=>showPrompt(1)}>Open Message</Button>
<Button onClick={()=>showPrompt(2)}>Open Confirmation</Button>
{prompt&&<SystemPrompt title="Information" message="This is a sample message." accept={{label:"OK",onClick:close}} cancel={prompt===2?{label:"Cancel",onClick:close}:undefined}/>}
<a href="?stage">Home stage</a>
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
