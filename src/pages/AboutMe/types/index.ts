// About Me 頁面的型別定義

export interface Project {
  /** 專案名稱 */
  name: string;
  /** 專案圖片 URL */
  image: string;
  /** 專案描述 */
  description: string;
  /** 專案連結（選填） */
  link?: string;
}

/** 經歷類別 */
export type ExperienceCategory = 'work' | 'college';

/** College 子類別 */
export type CollegeSubCategory = 'student' | 'exchange';

export interface Experience {
  /** 唯一識別 ID */
  id: number;
  /** 年份（顯示用） */
  year: string;
  /** 職位/角色名稱 */
  title: string;
  /** 公司/學校名稱 */
  company: string;
  /** 地點 */
  location: string;
  /** 代表圖片 URL */
  image: string;
  /** 主題色（hex 格式） */
  color: string;
  /** 簡短摘要 */
  summary: string;
  /** 詳細描述 */
  description: string;
  /** 技能列表 */
  skills: string[];
  /** 相關專案/作品 */
  projects: Project[];
  /** 經歷類別：work 或 college */
  category: ExperienceCategory;
  /** College 子類別（僅 category 為 college 時使用） */
  subCategory?: CollegeSubCategory;
}

/** 類別設定 */
export const categoryConfig = {
  work: {
    label: 'Work',
    icon: '💼',
    color: '#818cf8', // indigo
  },
  college: {
    label: 'College',
    icon: '🎓',
    color: '#34d399', // green
    subCategories: {
      student: { label: 'Student', color: '#34d399' },
      exchange: { label: 'Exchange', color: '#fbbf24' }, // amber
    },
  },
} as const;
