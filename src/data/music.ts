import type { TrackDescriptor } from "@/types/musicConfig";

/**
 * 侧栏音乐本地曲目数据源。
 * 遵循「零额外负担」原则：配置与数据解耦，此处专用于管理本地曲目列表。
 *
 * 添加曲目：在 musicTracks 中追加一项即可：
 * - id: 唯一标识
 * - title: 曲目标题
 * - artist: 艺术家（可选）
 * - cover: 封面图地址（可选；推荐相对 /src，亦支持 /public 或绝对 URL）
 * - source: 音频文件地址（相对 /public 或绝对 URL）
 * - duration: 曲目时长（秒，可选）
 */
export const musicTracks: readonly TrackDescriptor[] = [
	{
		id: "WE",
		title: "White Eternity",
		artist: "新田恵海",
		cover: "https://p1.music.126.net/XOR_D3TPLNwCUQGtvN08CQ==/5798824325135738.jpg",
		source: "assets/music/url/WhiteEternity.mp3",
		duration: 283,
	},
	{
		id: "WES",
		title: "White Eternity ~ Spring is in the air~ ",
		artist: "鈴湯",
		cover: "https://p1.music.126.net/YQSfQV_C20fhuwDD37XJQw==/18732379604386814.jpg",
		source: "/assets/music/url/WhiteEternitySpring.mp3",
		duration: 420,
	},
	{
		id: "WD",
		title: "White Diamond",
		artist: "Mineko Yamaoto",
		cover: "http://p1.music.126.net/f_UYdaROgM2Vye9xYD_JIw==/6057209557730086.jpg?param=130y130",
		source: "assets/music/url/WinterDiamond.mp3",
		duration: 284,
	},
	{
		id: "SDGL",
		title: "Starry Dream ~Gathering the stars of love~",
		artist: "Haruka Shimostsuki",
		cover: "http://p1.music.126.net/f_UYdaROgM2Vye9xYD_JIw==/6057209557730086.jpg?param=130y130",
		source: "assets/music/url/StarryDreamGatheringthestarsoflove.mp3",
		duration: 318,
	},
    {
       id: "NELS",
		title: "雪のエルフィンリート ～Never ending love song～",
		artist: "山本美禰子",
		cover: "https://p1.music.126.net/YQSfQV_C20fhuwDD37XJQw==/18732379604386814.jpg",
		source: "assets/music/url/Neverendinglovesong.mp3",
		duration: 403,
    },
	{
		id: "WEMA",
		title: "White Eternity ～Memories in the air～ (10th Anniversary Re-mix)",
		artist: "新田恵海",
		cover: "https://p1.music.126.net/YQSfQV_C20fhuwDD37XJQw==/18732379604386814.jpg",
		source: "assets/music/url/WhiteEternityMemoriesintheair.mp3",
		duration: 326,
    },
	{
       id: "SNU",
		title: "櫻ノ詩 - Piano Vocal ver -",
		artist: "Hana",
		cover: "http://p2.music.126.net/kdIuvWZBQg93OTeV7b1YdA==/109951166926766723.jpg?param=130y130",
		source: "assets/music/url/SakuranoUtaPianoVer.mp3",
		duration: 240,

	},
	{ 
		 id: "YHRH",
		title: "Yumezinohana",
		artist: "Hina:Ryo Hirohashi",
		cover: "/assets/cover/hina.webp",
		source: "assets/music/url/YumezinohanaHinaRyoHirohashi.mp3",
		duration: 192,
	},
	{
		id: "FCAS",
		title: "Flower Crown As A Cornerstone (10th Anniv. Ver.)",
		artist: "Roselia",
		cover: "http://p1.music.126.net/adjJyCDVMIZpPpXazn8T1g==/109951173687979880.jpg?param=130y130",
		source: "assets/music/url/Flowercrownasacornerstone.mp3",
		duration: 247 ,
	},
	{
		id: "FB",
		title: "Flashbacker",
		artist: "結束バンド",
		cover: "http://p1.music.126.net/dqzbrDjhtm4p9zoeCAGByA==/109951168110209473.jpg?param=177y177",
		source: "assets/music/url/Flashbacker.mp3",
		duration: 275 ,
	}



];
