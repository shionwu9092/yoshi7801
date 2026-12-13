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
	},
	{
		id: 6,
		title: "Exceeda Fa",
		imgurl: "https://scontent.fhkg1-1.fna.fbcdn.net/v/t39.30808-6/710827600_1027796819830976_8548559456806172049_n.jpg?stp=dst-jpg_tt6&cstp=mx961x962&ctp=s961x962&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=u9kqeqhd5gsQ7kNvwH5z1xJ&_nc_oc=AdqwgYczKLli1IjyI6EM2fJbS0vUSo8RbvDRI8bo1MAGodmmrEMbTL_pIPM1hOsUBvc&_nc_zt=23&_nc_ht=scontent.fhkg1-1.fna&_nc_gid=7xP6yw5NNYZ0z6JYVTFubg&_nc_ss=7b3a8&oh=00_AQXce_LYD0V3t0NpA60zlkU95Oy8XPkfND1_PDp9kkGhPQ&oe=6B1EA032",
		desc: "BA玩家，gal玩家",
		siteurl: "https://www.facebook.com/exceeda.fa#",
		tags: ["gal","friends"],
	},
    {
		id: 7,
		title: "綾波柚",
		imgurl: "https://scontent.fhkg1-1.fna.fbcdn.net/v/t39.30808-1/932172788_2220835902119121_6009093526310818141_n.jpg?stp=dst-jpg_tt6&cstp=mx450x456&ctp=s200x200&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=e99d92&_nc_ohc=zgBac8NbHr0Q7kNvwHGpTH1&_nc_oc=Adoq63RxeBjSuAzo5lEUJMbcAmOonjF54AtsQUKdQ310rYWijXuxa7igsFiSPS0hZIU&_nc_zt=24&_nc_ht=scontent.fhkg1-1.fna&_nc_gid=2F1P5lht8TH25Xp9gM_I6g&_nc_ss=7b3a8&oh=00_AQVoJDQDQ70pR3QKn1UhEZrZcMoOgvJwN-f_bzDPs-gbEw&oe=6B1EB188",
		desc: "終末地玩家，gal玩家，酪梨控",
		siteurl: "https://www.facebook.com/ling.bo.you",
		tags: ["gal","friends"],
	},
	{
		id: 8,
		title: "𝑺𝒌𝒂𝒅𝒊°",
		imgurl: "https://avatars.fastly.steamstatic.com/97d0be4035c46ee44251637aaf949190cdab13d6_full.jpg",
		desc: "cs pro,三角洲",
		siteurl: "https://steamcommunity.com/profiles/76561198806841201/",
		tags: ["cs","best friends"],
	},
	{
		id: 9,
		title: "KraNzAcmvolrI(Kaza)",
		imgurl: "https://avatars.fastly.steamstatic.com/673102c008a305130132857beafae212956910cc_full.jpg",
		desc: "cs pro,gal玩家,異環加藍色星源",
		siteurl: "https://steamcommunity.com/profiles/76561198849539738/",
		tags: ["cs","best friends"],
	},
	{
		id: 10,
		title: "Flandre",
		imgurl: "https://blog.flandreqwq.moe/uploads/de44dcb6-5bbf-488f-ba1a-9dfd5af922d1.webp",
		desc: "cs pro,gal玩家",
		siteurl: "https://blog.flandreqwq.moe/",
		tags: ["cs","best friends"],
	},
	
	
	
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
