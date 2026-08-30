import {
	Badge,
	Box,
	Button,
	Checkbox,
	CircularProgress,
	FormControlLabel,
	MenuItem,
	Pagination,
	Radio,
	RadioGroup,
	Select,
	Slider,
	Stack,
	Switch,
	Tab,
	Tabs,
	TextField,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { PreviewSection } from "./PreviewSection";

export function CommonControlsPreview() {
	const [tab, setTab] = useState(0);
	const [compactTab, setCompactTab] = useState(0);

	return (
		<>
			<PreviewSection title="Button">
				<Stack direction="row">
					<Button variant="outlined">キャンセル</Button>
					<Button>OK</Button>
				</Stack>
				<Button size="large">入場</Button>
				<Badge badgeContent={9}>
					<Button variant="outlined">通知</Button>
				</Badge>
			</PreviewSection>

			<PreviewSection title="Input・Select">
				<TextField placeholder="名前を入力してください" />
				<TextField disabled value="入力済み" />
				<Select defaultValue="1">
					<MenuItem value="1">1</MenuItem>
					<MenuItem disabled value="2">2</MenuItem>
				</Select>
				<Select defaultValue="1" disabled>
					<MenuItem value="1">1</MenuItem>
				</Select>
			</PreviewSection>

			<PreviewSection title="Tab">
				<Tabs value={tab} onChange={(_event, value: number) => setTab(value)}>
					<Tab label="絞り込み" />
					<Tab disabled label="並び替え" />
				</Tabs>
				<Tabs
					value={compactTab}
					variant="fullWidth"
					onChange={(_event, value: number) => setCompactTab(value)}
				>
					<Tab label="1" />
					<Tab label="2" />
					<Tab label="3" />
					<Tab label="4" />
					<Tab label="5" />
					<Tab disabled label="6" />
				</Tabs>
			</PreviewSection>

			<PreviewSection title="Setting Radio">
				<Box sx={{ bgcolor: "rgb(182.296 225.598 252.594)", px: 3, py: 2, width: "100%" }}>
					<RadioGroup defaultValue="on" row>
						<FormControlLabel control={<Radio size="small" />} label="ON" value="on" />
						<FormControlLabel control={<Radio size="small" />} label="OFF" value="off" />
					</RadioGroup>
				</Box>
			</PreviewSection>

			<PreviewSection title="Toggle・Slider">
				<FormControlLabel control={<Checkbox defaultChecked />} label="選択" />
				<FormControlLabel control={<Switch defaultChecked />} label="ON" />
				<FormControlLabel control={<Switch defaultChecked disabled />} label="無効" />
				<Slider defaultValue={50} />
				<Slider defaultValue={50} disabled />
			</PreviewSection>

			<PreviewSection title="Loading・Pagination">
				<CircularProgress />
				<Pagination count={5} page={2} />
				<Pagination count={5} page={2} size="small" />
				<Typography variant="caption">全状態を同じトップで確認できます</Typography>
			</PreviewSection>
		</>
	);
}
