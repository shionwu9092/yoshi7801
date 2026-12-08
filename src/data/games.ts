/**
 * 游戏展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/gamesConfig.ts 控制。
 *
 * 封面支持三种写法：
 * - src/assets 相对路径（如本文件所用，走 Astro 图片管线自动优化为 webp/avif）；
 * - /public 绝对路径（如 "/assets/games/xxx.webp"，原样输出）；
 * - 远程 URL（https://…）。
 *
 * 注：以下为演示条目——评分 / 时长 / 状态是占位数值，请按自己的实际情况调整；
 * 封面取自各游戏官方商店页或官网主视觉。
 */
import type { GameItem } from "@/types/gamesConfig";

export const gamesData: GameItem[] = [
	{
		id: "nte-neverness-to-everness",
		name: "NTE: Neverness to Everness",
		developer: "Hotta Studio",
		category: "open-world",
		status: "playing",
		cover: "assets/games/yihuan-hero.jpg",
		icon: "material-symbols:explore-outline-rounded",
		rating: 4.7,
		hours: 120,
		platform: "PC",
		year: "2026",
		tags: ["Open World", "Urban", "Supernatural"],
		description:
			"A supernatural urban open-world RPG. As an anomaly-user who senses the “waves” of people and anomalies, you join E.T.D Squad Six and investigate the city's paranormal events.",
		link: "https://yh.wanmei.com/main.html",
		featured: true,
	},
	{
		id: "Mario Kart Wii",
		name: "Mario Kart Wii",
		developer: "Nintendo",
		category: "Racing",
		status: "playing",
		cover: "assets/games/MarioKartWii-hero.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 5,
		hours: 200,
		platform: "Wii",
		year: "2008",
		tags: ["Racing"],
		description:
			"《Mario Kart Wii》是由任天堂情報開發本部所開發的賽車遊戲。《瑪利歐賽車Wii》是第6款瑪利歐賽車系列的遊戲，並且是第2款可使用任天堂Wi-Fi連接來上網玩的瑪利歐賽車遊戲。《瑪利歐賽車Wii》裡多加摩托車，並且可與12個電腦競賽，也可以連線對戰與多達12個人競賽。每購買《瑪利歐賽車Wii》時，便會附贈1個Wii方向盤。",
		link: "https://www.nintendo.co.jp/wii/rmcj/index.html",
		featured: true,  
	},
	{
		id: "Genshin Impact",
		name: "原神",
		developer: "米哈遊",
		category: "Open World",
		status: "playing",
		cover: "assets/games/genshinimpact-hero.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 4.8,
		hours: 1500,
		platform: "PC",
		year: "2020",
		tags: ["Open World", "Urban", "Supernatural"],
		description:
			"遊戲劇情於虛構世界的提瓦特大陸上展開，該世界分成七個國家，每個國家分別以一種元素為主題，並由對應元素的神明所分管。遊戲劇情的主角為「旅行者」，是一對在無數個世界中旅行的兄妹，因遭遇陌生神明阻攔在提瓦特被迫分離。玩家將扮演旅行者，為了尋找自己失散的唯一血親，並與派蒙一同遊歷七國。",
		link: "https://genshin.hoyoverse.com/zh-tw/",
		featured: true,  
	},
	{
        id: "AstralAir no Shiroki Towa",
		name: "星辰恋曲的白色永恒",
		developer: "FAVORITE",
		category: "gal",
		status: "completed",
		cover: "assets/games/AstralAirnoShirokiTowa-hero.webp",
		icon: "material-symbols:widgets-rounded",
		rating: 4.8,
		hours: 20,
		platform: "PC",
		year: "2014",
		tags: ["gal"],
		description:
			"主角榛名陸是一名「能力者」，自小覺醒能力之後被能力者組織「克洛諾斯」收養，在克洛諾斯長大並受教育，主線故事開始時接受克洛諾斯局長的任務，回到闊別多年的故鄉月之咲，和小隊搭檔螢鈴音、今崎日向一起調查月之咲異常氣象（各種氣象暴走，並且持續了連續兩年的寒冬，但是又沒有積雪）並護衛局長的兩個女兒。因此，陸入住了局長家且在月之咲的高中就讀，繼而結識了橘落葉、夕凪一夏、水之瀨琴里、科羅娜等一眾女主，並且還和童年玩伴雪雪重逢。藉由任務的執行和對「能力」由來的調查為主線，主角一行展開了一段奇異而又溫暖的故事",
		link: "https://www.favo-soft.jp/soft/product/WhiteEternity/index.html",
		featured: true,  

	},
	{
        id: "AstralAir no Shiroki Towa Fianle",
		name: "星辰恋曲的白色永恒 Finale",
		developer: "FAVORITE",
		category: "gal",
		status: "completed",
		cover: "assets/games/AstralAirnoShirokiTowafianle-hero.png",
		icon: "material-symbols:widgets-rounded",
		rating: 4.5,
		hours: 15,
		platform: "PC",
		year: "2017",
		tags: ["gal"],
		description:
			"月之咲迎來了第三年冬天。從前，不分四季，雪一直持續的下著。純白的在空中搖曳飄舞著，但並不會堆積。然而如今它卻已將世界染成了一片銀白。那麼，踏上尋找作為永遠之證——雪的結晶的旅途吧────",
		link: "https://www.favo-soft.jp/soft/product/AstralAirFinale/index.html",
		featured: true,  
    
	},
	{
    id: "Wish upon a shooting star",
		name: "星空的记忆 -Wish upon a shooting star",
		developer: "FAVORITE",
		category: "gal",
		status: "completed",
		cover: "assets/games/Wishupotashootingstar.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 4.7,
		hours: 20,
		platform: "PC",
		year: "2009",
		tags: ["gal"],
		description:
			"2012年，住在都市的小河坂洋，回到了出生的故鄉雲雀崎。當他回到帶有他兒時記憶的瞭望台時，洋遇見了持着巨大鐮刀的謎之少女梅婭。她的容貌與過去跟洋很要好的青梅竹馬很相似。少女自稱為死神。鐮刀是用來割除人們的噩夢。洋與梅婭的接觸使他慢慢的記憶起過去的青梅竹馬，且愈來愈想見到她……但是那對洋來說就是一個噩夢。然後到了七夕那一天―――",
		link: "https://www.favo-soft.jp/soft/product/AstralAirFinale/index.html",
	},
    {
		id: "izuna Kirameku Koi Iroha",
		name: "牵绊闪耀的恋之伊吕波",
		developer: "CRYSTALiA",
		category: "gal",
		status: "completed",
		cover: "assets/games/izunaKiramekuKoiIroha.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 4.6,
		hours: 25,
		platform: "PC",
		year: "2017",
		tags: ["gal"],
		description:
			"主角三城刀輝是正朝著成為刀鍛冶師之路邁進，叢雲學園的技巧科二年級生。他的祖先是知名鍛冶師，本人也受到來自各方的矚目，卻因為某個理由而遠離鍛冶刀劍，過著埋首於組裝機械的學生生活。某一天，刀輝發現了自稱為三城家守護神的「神明」，就此引領他遇見命運般的邂逅。「我希望由你打造我專屬的刀」藉由刀劍與她們結下的羈絆。是刀鍛冶師與劍士，也是男人與女人，締結特殊羈絆的故事就此揭開序幕。",
		link: "https://crystalia.amusecraft.com/mekuiro/",
		featured: true,   
		},
	{
		id: "izuna Kirameku Koi Iroha FD",
		name: "共结情缘的剑舞恋曲 -椿恋歌-",
		developer: "CRYSTALiA",
		category: "gal",
		status: "completed",
		cover: "assets/games/1.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 4.9,
		hours: 15,
		platform: "PC",
		year: "2019",
		tags: ["gal"],
		description:
			"鍛刀匠主角三城刀輝與學園最強的年上青梅竹馬「朱雀院椿」。既以刃道夥伴的身份、也以戀人的關係建立起了堅固的羈絆，並朝著二人的未來邁出嶄新的一步。",
		link: "https://crystalia.amusecraft.com/tsubaki/index.html",
		featured: true,  
	},
	{
		id: "Eternal Heart",
		name: "星空的记忆 Eternal Heart",
		developer: "FAVORITE",
		category: "gal",
		status: "completed",
		cover: "assets/games/280.webp",
		icon: "material-symbols:widgets-rounded",
		rating: 4.8,
		hours: 10,
		platform: "PC",
		year: "2010",
		tags: ["gal"],
		description:
			"《星空的記憶 -流星下的願景-》和《星空的記憶 永恆之心》的合集版本《星空的記憶 COMPLETE》（日語：星空のメモリア COMPLETE）於2010年11月26日由FAVORITE發行。。",
		link: "https://www.favo-soft.jp/soft/product/EternalHeart/index.htm",
		featured: true, 
	},
    {
		id: "The Spark of Love Amidst the Swaying Crimson Moon",
		name: "红月摇曳的恋之星火",
		developer: "CRYSTALiA",
		category: "gal",
		status: "completed",
		cover: "assets/games/2.webp",
		icon: "material-symbols:widgets-rounded",
		rating: 4.8,
		hours: 20,
		platform: "PC",
		year: "2020",
		tags: ["gal"],
		description:
			"《「刃道」——那是204X年的日本最熱門的，以真劍來進行比試的近未來運動競技。而就在今年，有兩位少女入學到了這個以教導刃道為主的學校「叢雲學園」。她們一人雖然粗放但充滿著熱情，並且其體內蘊涵著莫大力量在刀刃上釋放的風嶺雪月花。而另一人則是聰明伶俐，擁有著縝密的思考以及天才般的劍術領悟力的朱雀院紅葉。",
		link: "https://crystalia.amusecraft.com/yureaka/index.html",
		featured: true, 
	},
	{
		id: "Blue Archive",
		name: "Blue Archive",
		developer: "NEXON",
		category: "role",
		status: "playing",
		cover: "assets/games/bluearchive.webp",
		icon: "material-symbols:widgets-rounded",
		rating: 3.8,
		hours: 1200 ,
		platform: "PC.Ios.Andriod",
		year: "2021",
		tags: ["role"] ,
		description:
			"玩家將扮演聯邦搜查社團「夏萊」的顧問老師，在巨大學園都市「奇普托斯」帶領持槍少女學生解決各種事件。",
		link: "https://www.nexon.com/main/en/Blue%20Archive/details",
	}
	





];
