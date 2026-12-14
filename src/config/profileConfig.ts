import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "https://avatars.fastly.steamstatic.com/07ddd8f725c025e7efba4274eb5fee54db7a4e74_full.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Yoshi",
	bio: "我是Yoshi的，主要喜歡遊戲、小說、動漫",
	links: [
		{
			name: "X",
			icon: "fa7-brands:x-twitter", // Visit https://icones.js.org/ for icon codes
			// You will need to install the corresponding icon set if it's not already included
			// `pnpm add @iconify-json/<icon-set-name>`
			url: "https://x.com/yoshi78017?s=11",
		},
		{
			name: "Steam",
			icon: "fa7-brands:steam",
			url: "https://steamcommunity.com/id/Sayuri8802/",
		},
		{
			name: "Bilibili",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/1834893926?spm_id_from=333.1007.0.0",
		},
		{
			name: "facebook",
			icon: "fa7-brands:facebook",
			url: "https://www.facebook.com/profile.php?id=61596941354174&locale=zh_HK",
		},
		{
			name: "youtube",
			icon: "fa7-brands:youtube",
			url: "https://www.youtube.com/@Yoshi7801",
		},
		{
			name: "Discord",
			icon: "fa7-brands:discord",
			url: "https://discord.com/users/yoshi7801",
		},
		
		
		
	],
});
