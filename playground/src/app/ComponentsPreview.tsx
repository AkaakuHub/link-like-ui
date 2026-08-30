import {
	AppBar,
	Badge,
	BottomNavigation,
	BottomNavigationAction,
	Box,
	Button,
	Checkbox,
	CircularProgress,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	FormControlLabel,
	MenuItem,
	Pagination,
	Radio,
	RadioGroup,
	Select,
	Slider,
	Snackbar,
	Stack,
	Switch,
	Tab,
	Tabs,
	TextField,
	Toolbar,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { SchoolIdolStagePreview } from "./SchoolIdolStagePreview";

export function ComponentsPreview() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [tab, setTab] = useState(0);
	const [compactTab, setCompactTab] = useState(0);
	const [footerAction, setFooterAction] = useState(1);

	return (
		<Box
			component="main"
			sx={{
				minHeight: "100dvh",
				mx: "auto",
				px: 1.5,
				py: 4,
				width: 360,
			}}
		>
			<AppBar>
				<Toolbar>
					<Typography variant="h4">UI確認</Typography>
				</Toolbar>
			</AppBar>
			<Toolbar />
			<Stack spacing={4} sx={{ alignItems: "center" }}>
				<Typography variant="h6">MUIテーマ</Typography>

				<Stack direction="row">
					<Button variant="outlined">キャンセル</Button>
					<Button>OK</Button>
				</Stack>
				<Button size="large">入場</Button>

				<TextField placeholder="名前を入力してください" />
				<TextField disabled value="入力済み" />

				<Tabs
					value={tab}
					onChange={(_event, value: number) => {
						setTab(value);
					}}
				>
					<Tab label="絞り込み" />
					<Tab disabled label="並び替え" />
				</Tabs>
				<Tabs
					value={compactTab}
					variant="fullWidth"
					onChange={(_event, value: number) => {
						setCompactTab(value);
					}}
				>
					<Tab label="1" />
					<Tab label="2" />
					<Tab label="3" />
					<Tab label="4" />
					<Tab label="5" />
					<Tab disabled label="6" />
				</Tabs>

				<RadioGroup defaultValue="on" row>
					<FormControlLabel control={<Radio />} label="ON" value="on" />
					<FormControlLabel control={<Radio />} label="OFF" value="off" />
				</RadioGroup>
				<RadioGroup defaultValue="on" row>
					<FormControlLabel
						control={<Radio size="small" />}
						label="ON"
						value="on"
					/>
					<FormControlLabel
						control={<Radio size="small" />}
						label="OFF"
						value="off"
					/>
				</RadioGroup>

				<FormControlLabel control={<Checkbox defaultChecked />} label="選択" />
				<FormControlLabel control={<Switch defaultChecked />} label="ON" />
				<FormControlLabel
					control={<Switch defaultChecked disabled />}
					label="無効"
				/>
				<Select defaultValue="1">
					<MenuItem value="1">1</MenuItem>
					<MenuItem disabled value="2">
						2
					</MenuItem>
				</Select>
				<Select defaultValue="1" disabled>
					<MenuItem value="1">1</MenuItem>
				</Select>
				<CircularProgress />
				<Badge badgeContent={9}>
					<Button variant="outlined">通知</Button>
				</Badge>
				<Pagination count={5} page={2} />
				<Pagination count={5} page={2} size="small" />
				<Slider defaultValue={50} />
				<Slider defaultValue={50} disabled />

				<Button
					onClick={() => {
						setDialogOpen(true);
					}}
				>
					Popupを開く
				</Button>
				<SchoolIdolStagePreview />
			</Stack>

			<Dialog
				onClose={() => {
					setDialogOpen(false);
				}}
				open={dialogOpen}
			>
				<DialogTitle>確認</DialogTitle>
				<DialogContent>この内容でよろしいですか？</DialogContent>
				<DialogActions>
					<Button
						onClick={() => {
							setDialogOpen(false);
						}}
						variant="outlined"
					>
						キャンセル
					</Button>
					<Button
						onClick={() => {
							setDialogOpen(false);
						}}
					>
						OK
					</Button>
				</DialogActions>
			</Dialog>
			<Snackbar message="フォロー数が上限に達しています" open />
			<BottomNavigation
				onChange={(_event, value: number) => {
					setFooterAction(value);
				}}
				value={footerAction}
			>
				<BottomNavigationAction icon={<span />} label="戻る" />
				<BottomNavigationAction icon={<span />} label="メニュー" />
				<BottomNavigationAction icon={<span />} label="ホーム" />
			</BottomNavigation>
		</Box>
	);
}
