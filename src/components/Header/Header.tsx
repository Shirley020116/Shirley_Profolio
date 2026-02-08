import { useState } from 'react'
import styles from './Header.module.scss'
import avatar from '../../assets/avator.jpg'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <a href="#about">About Me</a>
          <a href="#articles">Articles</a>
          <a href="#project">Project</a>
        </nav>

        <a href="#contact" className={styles.contactBtn}>
          Contact
        </a>
      </div>
    </header>
  )
}