/**
 * 技能页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/skillsConfig.ts 控制。
 */
import type { SkillItem } from "@/types/skillsConfig";

export const skillsData: SkillItem[] = [
	{
		name: "Word",
		description:
			"good for word.",
		icon: "simple-icons:Word",
		category: "文字",
		level: "intermediate",
	},
	{
		name: "PowerPoint",
		description:
			"good for PowerPoint.",
		icon: "simple-icons:PowerPoint",
		category: "文字",
		level: "expert",
	},
	{
		name: "powerdirector",
		description:
			"good for powerdirector.",
		icon: "simple-icons:powerdirector",
		category: "剪片",
		level: "advanced",
	},
	{
		name: "notebook",
		description:
			"good for notebook.",
		icon: "simple-icons:notebook",
		category: "文字",
		level: "expert",
	},
	

    
	
];

/** 获取所有技能数据列表 */
export function getSkillsList(): SkillItem[] {
	return skillsData;
}
