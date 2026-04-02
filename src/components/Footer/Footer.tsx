import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Github, label: 'GitHub', url: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com' },
  { icon: Mail, label: 'Email', url: 'mailto:40900101Eshirley@gmail.com' },
];

// 小雪花裝飾
const MiniSnowflake: React.FC<{ className?: string; delay?: number }> = ({ className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className={className}
  >
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-indigo-200">
      <path
        d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  </motion.div>
);

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 px-6">
      <div className="max-w-4xl mx-auto">
        {/* 懸浮卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-200/50 border border-white/50 px-8 py-6"
        >
          {/* 左側小雪花裝飾 */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3">
            <MiniSnowflake delay={0.2} />
            <MiniSnowflake delay={0.4} className="ml-2 opacity-60" />
          </div>

          {/* 右側小雪花裝飾 */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3">
            <MiniSnowflake delay={0.3} className="ml-2 opacity-60" />
            <MiniSnowflake delay={0.5} />
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* 左側：名字 + 設計師線條 */}
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="hidden md:block w-12 h-px bg-gradient-to-r from-transparent to-slate-300 origin-left"
              />
              <span className="text-2xl md:text-3xl font-extralight text-slate-700 tracking-wide">
                Shirley
              </span>
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-slate-300" />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-indigo-400"
                />
              </div>
            </div>

            {/* 中間：社群 icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-slate-50/80 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-indigo-500 hover:bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50 transition-all"
                  title={link.label}
                >
                  <link.icon size={18} />
                </motion.a>
              ))}
            </div>

            {/* 右側：版權 */}
            <p className="text-xs text-slate-400 flex items-center gap-1">
              © {new Date().getFullYear()} · Made with
              <Heart size={12} className="text-pink-400" fill="currentColor" />
              in Taiwan
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
