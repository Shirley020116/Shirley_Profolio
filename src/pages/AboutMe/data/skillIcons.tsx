import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiVuedotjs,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiSass,
  SiNodedotjs,
  SiGraphql,
  SiFigma,
  SiGit,
  SiFramer,
  SiVercel,
  SiVite,
  SiWebpack,
  SiRedux,
  SiPrisma,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiFirebase,
  SiSupabase,
  SiStorybook,
  SiJest,
  SiCypress,
  SiPython,
  SiSwift,
  SiFlutter,
} from 'react-icons/si';
import { Code2, Palette, Sparkles, TestTube } from 'lucide-react';

type IconComponent = React.ComponentType<{ className?: string; size?: number }>;

/**
 * 技能圖標對照表
 *
 * 新增技能圖標：
 * 1. 從 react-icons/si 引入對應的圖標
 * 2. 在下方 mapping 加入對應關係
 *
 * 名稱匹配規則：不分大小寫，會自動轉換
 */
const iconMapping: Record<string, IconComponent> = {
  // Frontend Frameworks
  'react': SiReact,
  'react.js': SiReact,
  'reactjs': SiReact,
  'next.js': SiNextdotjs,
  'nextjs': SiNextdotjs,
  'next': SiNextdotjs,
  'vue': SiVuedotjs,
  'vue.js': SiVuedotjs,
  'vuejs': SiVuedotjs,

  // Languages
  'typescript': SiTypescript,
  'ts': SiTypescript,
  'javascript': SiJavascript,
  'js': SiJavascript,
  'html': SiHtml5,
  'html5': SiHtml5,
  'css': SiCss3,
  'css3': SiCss3,
  'python': SiPython,
  'swift': SiSwift,

  // Styling
  'tailwind': SiTailwindcss,
  'tailwind css': SiTailwindcss,
  'tailwindcss': SiTailwindcss,
  'sass': SiSass,
  'scss': SiSass,

  // Animation
  'framer': SiFramer,
  'framer motion': SiFramer,
  'framer-motion': SiFramer,
  'css animation': Sparkles,

  // Backend & Database
  'node': SiNodedotjs,
  'node.js': SiNodedotjs,
  'nodejs': SiNodedotjs,
  'graphql': SiGraphql,
  'prisma': SiPrisma,
  'mongodb': SiMongodb,
  'postgresql': SiPostgresql,
  'postgres': SiPostgresql,
  'firebase': SiFirebase,
  'supabase': SiSupabase,

  // Design Tools
  'figma': SiFigma,
  'prototyping': Palette,

  // DevOps & Tools
  'git': SiGit,
  'docker': SiDocker,
  'vercel': SiVercel,
  'vite': SiVite,
  'webpack': SiWebpack,

  // State Management
  'redux': SiRedux,

  // Testing
  'storybook': SiStorybook,
  'jest': SiJest,
  'cypress': SiCypress,
  'playwright': TestTube,
  'testing': TestTube,

  // Mobile
  'flutter': SiFlutter,
  'react native': SiReact,
  'react-native': SiReact,
};

/**
 * 根據技能名稱取得對應圖標
 * 若找不到對應圖標，回傳預設的 Code2 圖標
 */
export const getSkillIcon = (skillName: string): IconComponent => {
  const normalizedName = skillName.toLowerCase().trim();
  return iconMapping[normalizedName] || Code2;
};

/**
 * 檢查是否有對應的技能圖標
 */
export const hasSkillIcon = (skillName: string): boolean => {
  const normalizedName = skillName.toLowerCase().trim();
  return normalizedName in iconMapping;
};
