'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>

        {/* LOGO */}
        <Link href="/" className={styles.brand}>
          <div className={styles.logoWrap}>
            <Image
              src="/logo.jpg"
              alt="Logo NVDD"
              width={52}
              height={52}
              className={styles.logoImg}
              priority
            />
          </div>
          <div className={styles.brandText}>
            <strong>N.V.D.D</strong>
            <span>Nouvelle Vision · Développement Durable</span>
          </div>
        </Link>

        {/* LIENS DESKTOP */}
        <ul className={styles.links}>
          <li><Link href="/#missions">Missions</Link></li>
          <li><Link href="/about">À Propos</Link></li>
          <li><Link href="/#territoire">Notre Siège</Link></li>
          <li><Link href="/contact" className={styles.ctaBtn}>Nous Rejoindre</Link></li>
        </ul>

        {/* BURGER MOBILE */}
        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/#missions" onClick={() => setMenuOpen(false)}>Missions</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>À Propos</Link>
          <Link href="/#territoire" onClick={() => setMenuOpen(false)}>Notre Siège</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className={styles.mobileCta}>
            Nous Rejoindre
          </Link>
        </div>
      )}
    </nav>
  )
}
