/**
 * 设备展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/devicesConfig.ts 控制。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "wimdows 11",
		name: 'Yoshi"',
		brand: "Asus",
		category: "desktop",
		status: "active",
		specs: "Intel i5914600KF  / 32GBGB / 4TB",
		description:
			"主要玩游戏剪片.",
		icon: "material-symbols:laptop-mac-rounded",
		featured: true,
		year: "2025",
		,
	},
	{
		id: "iphone-17",
		name: "iPhone 17",
		brand: "Apple",
		category: "mobile",
		status: "active",
		specs: "Natural Titanium / 256GB",
		description:
			"主要上網，聽歌，打電話，手遊只外出才玩，一般用電腦。",
		icon: "material-symbols:phone-iphone",
		featured: true,
		year: "2026",
	},
	{
		id: "ipad-mini-6",
		name: 'iPad mini 6"',
		brand: "Apple",
		category: "mobile",
		status: "backup",
		specs: "Space Gray / 256GB",
		description:
			"现在好少用，一般用只有我妹用电脑才用。",
		icon: "material-symbols:tablet-mac-rounded",
		year: "2022",
	},
];

/** 获取所有设备数据列表 */
export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
