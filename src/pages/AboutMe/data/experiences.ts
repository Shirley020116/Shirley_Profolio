import type { Experience } from '../types';

/**
 * 經歷資料
 *
 * 新增經歷只需要在這個陣列加入新的物件即可
 * 頁面會自動按照 id 順序排列（建議按時間順序給 id）
 *
 * 類別說明：
 * - category: 'work' | 'college'
 * - subCategory: 'student' | 'exchange'（僅 college 需要）
 */
export const experiences: Experience[] = [
  // ===== Work Experiences =====
  {
    id: 1,
    year: "2024",
    title: "Frontend Engineer",
    company: "Company Name",
    location: "Taipei",
    image: "",
    color: "#818cf8",
    summary: "Building immersive digital experiences that bridge design and code.",
    description: "Focused on creating seamless user interfaces with attention to micro-interactions and performance optimization. Led the development of internal design systems and collaborated closely with product teams.",
    skills: ["React", "TypeScript", "Framer Motion", "Tailwind CSS", "Figma"],
    projects: [
      {
        name: "Design System",
        image: "",
        description: "Component library for enterprise applications",
      },
      {
        name: "Dashboard UI",
        image: "",
        description: "Analytics dashboard with real-time data visualization",
      },
    ],
    category: "work",
  },
  {
    id: 2,
    year: "2023",
    title: "Frontend Developer",
    company: "Previous Company",
    location: "Taipei",
    image: "",
    color: "#a78bfa",
    summary: "Crafting responsive web interfaces with modern technologies.",
    description: "Developed and maintained multiple web applications, focusing on code quality and user experience.",
    skills: ["Next.js", "React", "GraphQL", "SCSS", "Node.js"],
    projects: [
      {
        name: "E-commerce Platform",
        image: "",
        description: "Full-featured online shopping experience",
      },
    ],
    category: "work",
  },

  // ===== College Experiences =====
  {
    id: 3,
    year: "2022",
    title: "Exchange Student",
    company: "University Name",
    location: "Country",
    image: "",
    color: "#fbbf24", // amber for exchange
    summary: "A semester abroad exploring new perspectives and cultures.",
    description: "Participated in international exchange program, took courses in design and technology, and collaborated with students from diverse backgrounds.",
    skills: ["Communication", "Adaptability", "English"],
    projects: [
      {
        name: "Exchange Project",
        image: "",
        description: "Collaborative project with international team",
      },
    ],
    category: "college",
    subCategory: "exchange",
  },
  {
    id: 4,
    year: "2021",
    title: "Computer Science Student",
    company: "University Name",
    location: "Taipei",
    image: "",
    color: "#34d399", // green for student
    summary: "Foundation years in computer science and design thinking.",
    description: "Studied computer science fundamentals, participated in hackathons, and developed passion for frontend development.",
    skills: ["Python", "JavaScript", "Algorithm", "Data Structure"],
    projects: [
      {
        name: "Graduation Project",
        image: "",
        description: "Capstone project description",
      },
    ],
    category: "college",
    subCategory: "student",
  },
];

/**
 * 新增經歷模板
 *
 * Work 經歷：
 * {
 *   id: 5,
 *   year: "2024",
 *   title: "職位名稱",
 *   company: "公司名稱",
 *   location: "地點",
 *   image: "",
 *   color: "#818cf8",
 *   summary: "簡短描述",
 *   description: "詳細描述",
 *   skills: ["技能1", "技能2"],
 *   projects: [],
 *   category: "work",
 * },
 *
 * College 經歷：
 * {
 *   id: 6,
 *   year: "2020",
 *   title: "角色名稱",
 *   company: "學校名稱",
 *   location: "地點",
 *   image: "",
 *   color: "#34d399",
 *   summary: "簡短描述",
 *   description: "詳細描述",
 *   skills: ["技能1", "技能2"],
 *   projects: [],
 *   category: "college",
 *   subCategory: "student", // 或 "exchange"
 * },
 */
