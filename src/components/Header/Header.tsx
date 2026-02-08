import { useState, useRef, useEffect } from 'react'
import styles from './Header.module.scss'
import avatar from '../../assets/avator.jpg'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({})
  const [isVisible, setIsVisible] = useState(false)
  const navRef = useRef(null)

  const handleMouseEnter = (e) => {
    const navRect = navRef.current.getBoundingClientRect()
    const linkRect = e.currentTarget.getBoundingClientRect()
    
    setIndicatorStyle({
      width: linkRect.width,
      height: linkRect.height,
      left: linkRect.left - navRect.left,
      top: linkRect.top - navRect.top
    })
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    setIsVisible(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img 
            src={avatar} 
            alt="Yi Ning" 
            className={styles.avatar}
          />
        </div>
        
        <nav 
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          ref={navRef}
          onMouseLeave={handleMouseLeave}
        >
          {/* 滑動的毛玻璃指示器 */}
          <div 
            className={`${styles.indicator} ${isVisible ? styles.indicatorVisible : ''}`}
            style={indicatorStyle}
          />
          
          <a 
            href="#about"
            onMouseEnter={handleMouseEnter}
          >
            About Me
          </a>
          <a 
            href="#articles"
            onMouseEnter={handleMouseEnter}
          >
            Articles
          </a>
          <a 
            href="#project"
            onMouseEnter={handleMouseEnter}
          >
            Project
          </a>
        </nav>
        
        <a href="#contact" className={styles.contactBtn}>
          Contact
        </a>
      </div>
    </header>
  )
}