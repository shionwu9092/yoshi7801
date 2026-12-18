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
		cover: "https://lambda.vgmtreasurechest.com/soundtracks/astralair-no-shiroki-towa-fhd-reeternity-music-songs-perfect-collection-2025/30%20Front.jpg",
		source: "assets/music/url/WhiteEternity.mp3",
		duration: 283,
	},
	{
		id: "WES",
		title: "White Eternity ~ Spring is in the air~ ",
		artist: "鈴湯",
		cover: "https://lambda.vgmtreasurechest.com/soundtracks/astralair-no-shiroki-towa-fhd-reeternity-music-songs-perfect-collection-2025/30%20Front.jpg",
		source: "/assets/music/url/WhiteEternitySpring.mp3",
		duration: 420,
	},
	{
		id: "WD",
		title: "White Diamond",
		artist: "Mineko Yamaoto",
		cover: "https://lambda.vgmtreasurechest.com/soundtracks/hoshizora-no-memoria-hd-music-collection-2020/00%20Front%20display.jpg",
		source: "assets/music/url/WinterDiamond.mp3",
		duration: 284,
	},
	{
		id: "SDGL",
		title: "Starry Dream ~Gathering the stars of love~",
		artist: "Haruka Shimostsuki",
		cover: "https://lambda.vgmtreasurechest.com/soundtracks/hoshizora-no-memoria-hd-music-collection-2020/00%20Front%20display.jpg",
		source: "assets/music/url/StarryDreamGatheringthestarsoflove.mp3",
		duration: 318,
	},
    {
       id: "NELS",
		title: "雪のエルフィンリート ～Never ending love song～",
		artist: "山本美禰子",
		cover: "https://jetta.vgmtreasurechest.com/soundtracks/favorite-15th-anniversary-vocal-collection/00%20Front.jpg",
		source: "assets/music/url/Neverendinglovesong.mp3",
		duration: 403,
    },
	{
		id: "WEMA",
		title: "White Eternity ～Memories in the air～ (10th Anniversary Re-mix)",
		artist: "新田恵海",
		cover: "https://lambda.vgmtreasurechest.com/soundtracks/astralair-no-shiroki-towa-fhd-reeternity-music-songs-perfect-collection-2025/30%20Front.jpg",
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
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/82/cd/08/82cd0870-66f5-9945-bd07-6957ebd6203e/PA00138621_0_185605_jacket.jpg/316x316bb.webp",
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
	},
	{
		id: "IICAC",
		title: "If I Could Be A Constellation",
		artist: "結束バンド",
		cover: "http://p1.music.126.net/dqzbrDjhtm4p9zoeCAGByA==/109951168110209473.jpg?param=177y177",
		source: "assets/music/url/IfIcouldbeaconstellation.mp3",
		duration: 258 ,
	},
	{
		id: "TS",
		title: "Tsuki-shirube",
		artist: "Miyako:Akane Fujita",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c6/1c/ca/c61cca78-5a71-649a-a679-2ac9303add4b/PA00165625_0_204774_jacket.jpg/316x316bb.webp",
		source: "assets/music/url/TsukiShirube.mp3",
		duration: 270 ,
	},
	{
		id: "REB",
		title: "Remember",
		artist: "yuigot, Cosmic Princess Kaguya!, Yachiyo Runami(cv.Saori Hayami)",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b3/1b/50/b31b50d3-c70b-3272-bfea-e370638593b3/4550752693389_cover.png/316x316bb.webp",
		source: "assets/music/url/Remember.mp3",
		duration: 232 ,
	},
	{
		id: "WIM",
		title: "World Is Mine (Kaguya&Yachiyo Runami Ver.) [Cpk! Remix]",
		artist: "ryo, Kaguya(cv.Yuko Natsuyoshi), Cosmic Princess Kaguya!, Yachiyo Runami(cv.Saori Hayami)",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b3/1b/50/b31b50d3-c70b-3272-bfea-e370638593b3/4550752693389_cover.png/316x316bb.webp",
		source: "assets/music/url/WorldIsMine.mp3",
		duration: 226 ,
	},
    {
		id: "RA",
		title: "Remember Again",
		artist: "Iroha:Misato Fukuen",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/da/da/3e/dada3e50-7ddf-125d-2358-f069e558cdaf/PA00233503_0_257221_jacket.jpg/316x316bb.webp",
		source: "assets/music/url/RememberAgain.mp3",
		duration: 228 ,
	},
	{
		id: "KKS",
		title: "Kira Kira Star!",
		artist: "Poppin'Party",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e8/85/33/e8853391-a1a0-6750-c256-dcee6ccf72ec/198704404634_Cover.jpg/316x316bb.webp",
		source: "assets/music/url/KiraKiraStar.mp3",
		duration: 275 ,
	},
	{
		id: "FBA",
		title: "FIRE BIRD",
		artist: "Roselia",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/05/81/6e/05816e97-59fa-da2e-faa1-550304d1bc89/198704389368_Cover.jpg/316x316bb.webp",
		source: "assets/music/url/FIREBIRD.mp3",
		duration: 324 ,
	},
    {
		id: "NAT",
		title: "Neo-Aspect",
		artist: "Roselia",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/05/81/6e/05816e97-59fa-da2e-faa1-550304d1bc89/198704389368_Cover.jpg/316x316bb.webp",
		source: "assets/music/url/NeoAspect.mp3",
		duration: 310 ,
	},
	{
		id: "PIE",
		title: "Promise ",
		artist: "Roselia",
		cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/05/81/6e/05816e97-59fa-da2e-faa1-550304d1bc89/198704389368_Cover.jpg/316x316bb.webp",
		source: "assets/music/url/Promise.mp3",
		duration: 304 ,
	},
	{
		id: "REC",
		title: "さくら、Reincarnation ",
		artist: "佐咲紗花",
		cover: "https://jetta.vgmtreasurechest.com/soundtracks/sakura-moyu.-as-the-nights-reincarnation-music-collection-2019/00%20Front%20small.jpg",
		source: "assets/music/url/Reincarnation.mp3",
		duration: 299 ,
	},
	{
		id: "NGT",
		title: "さくら、もゆ ",
		artist: "夏和小",
		cover: "https://jetta.vgmtreasurechest.com/soundtracks/sakura-moyu.-as-the-nights-reincarnation-music-collection-2019/00%20Front%20small.jpg",
		source: "assets/music/url/Night.mp3",
		duration: 340 ,
	},





];
