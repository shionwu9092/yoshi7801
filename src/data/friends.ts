/**
 * 友情链接数据配置（结构与 Mizuki 同款，便于互相迁移）。
 * 用于管理友情链接页面的数据：src/pages/friends.astro → organisms/FriendSection。
 *
 * 添加友链：在 friendsData 中追加一项即可，页面 / 筛选标签自动生成。
 * tags 会聚合为页面顶部的筛选 chip（OR 命中：选中多个标签时命中任一即显示）。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "颜",
		imgurl: "https://avatars.akamai.steamstatic.com/ea8069f705b711573900f11fcab3240c9587e14d_full.jpg",
		desc: "帮我修改少少blog,ty",
		siteurl: "https://steamcommunity.com/id/rainyan/",
		tags: ["Blog", "Theme","Friends"],
	},
	{
		id: 2,
		title: "Sayorii",
		imgurl: "https://shared.fastly.steamstatic.com/community_assets/images/items/3882350/bbb91f4f970f7f5632e71e1f1fa2d83fe6a14aaa.gif",
		desc: "My best friends",
		siteurl: "https://steamcommunity.com/profiles/76561199086289865",
		tags: ["Friends","cs"],
	},
	{
		id: 3,
		title: "ik",
		imgurl: "https://avatars.fastly.steamstatic.com/aeea1b2f48f214ff2a2cd0d36d5b06c86fd61756_full.jpg",
		desc: "帮人不少的朋友",
		siteurl: "https://steamcommunity.com/id/akiby/",
		tags: ["cs","friends"],
	},
    {
		id: 4,
		title: "Enny(Terpe)",
		imgurl: "https://avatars.fastly.steamstatic.com/f03af84d17a6baac54d4d69ef5041dc0689f5191_full.jpg",
		desc: "好的广东朋友",
		siteurl: "https://steamcommunity.com/profiles/76561198424590857/",
		tags: ["cs","best friends"],
	},
	{
		id: 5,
		title: "水音ちゆき",
		imgurl: "https://scontent.fhkg1-2.fna.fbcdn.net/v/t39.30808-1/927345026_122210054258594854_4888673978470924706_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s200x200&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=1d2534&_nc_ohc=pPu-aLNM-WEQ7kNvwFq0yDB&_nc_oc=Adq2UDssfKkB2oREzstbBmEVApF0XTnbdTF1JzSE3MOkGWsv1dZm60XwHqHyfPArP0M&_nc_zt=24&_nc_ht=scontent.fhkg1-2.fna&_nc_gid=UsewFST0o6UVFLVhSZUHDw&_nc_ss=7b3a8&oh=00_AQVtZlJ7u1od43ZFXGjv1n96wS5SYa767PZvtU0DMtJWew&oe=6B1EA546",
		desc: "Gal女玩家",
		siteurl: "https://www.facebook.com/meru.nya.2025?locale=zh_HK",
		tags: ["gal","friends"],
	}
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
