"use client";

import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Header.module.scss';
import avatar from '@/assets/avator.jpg';

const navItems = [
  { id: 'about', label: 'About Me', path: '/about' },
  { id: 'articles', label: 'Articles', path: '/articles' },
  { id: 'project', label: 'Project', path: '/project' },
];

export default function Header() {
  const location = useLocation();
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link to="/">
            <img src={avatar} alt="Yi Ning" className={styles.avatar} />
          </Link>
        </div>
        
        <nav 
          className={styles.nav}
          onMouseLeave={() => setHoveredTab(null)}
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const isVisualActive = hoveredTab ? hoveredTab === item.id : isActive;
            
            return (
              <Link
                key={item.id}
                to={item.path}
                onMouseEnter={() => setHoveredTab(item.id)}
                className="relative px-6 py-2 text-sm"
              >
                {isVisualActive && (
                  <motion.div
                    layoutId="navbar-glass-frame"
                    className="absolute inset-0 rounded-full z-0 overflow-hidden"
                    // 這裡調整物理質感： mass 增加會更有重量感
                    transition={{ type: "spring", stiffness: 350, damping: 35, mass: 1 }}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.35)',
                      backdropFilter: 'blur(12px) saturate(180%)',
                      border: '1px solid rgba(255, 255, 255, 0.5)',
                      // 多層陰影：外發光 + 深色投影
                      boxShadow: `
                        0 4px 15px rgba(0, 0, 0, 0.05),
                        inset 0 0 10px rgba(255, 255, 255, 0.5),
                        inset 0 0 2px rgba(255, 255, 255, 1)
                      `
                    }}
                  >
                    <motion.div 
                      className="absolute inset-0 opacity-40 bg-gradient-to-r from-transparent via-white to-transparent"
                      style={{ skewX: -20, width: '200%' }}
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                    
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                  </motion.div>
                )}
                
                <motion.span 
                  className="relative z-10 font-medium tracking-wide transition-all"
                  animate={{
                    color: isVisualActive ? '#1e293b' : '#94a3b8',
                    scale: isVisualActive ? 1.02 : 1,
                    filter: isVisualActive ? 'blur(0px)' : 'blur(0.5px)'
                  }}
                >
                  {item.label}
                </motion.span>
              </Link>
            );
          })}
        </nav>
        
        <Link to="/contact" className={styles.contactBtn}>
          Contact
        </Link>
      </div>
    </header>
  );
}