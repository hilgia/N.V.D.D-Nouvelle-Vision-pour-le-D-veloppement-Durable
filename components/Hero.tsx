'use client'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Image de fond */}
      <div className={styles.heroBg} />
      {/* Overlay vert foncé */}
      <div className={styles.heroOverlay} />

      <div className={styles.container}>
        {/* GAUCHE */}
        <div className={styles.left}>
          <div className={styles.badge}>
            <span className={styles.flagStrip} />
            <span>République du Congo · Brazzaville</span>
          </div>

          <p className={styles.welcome}>✦ Bienvenue dans notre association ✦</p>

          <h1 className={styles.title}>
            Une <em>vision</em> nouvelle<br />
            pour un avenir<br />
            <span className={styles.titleGreen}>durable</span>
          </h1>

          <p className={styles.desc}>
            La <strong>Nouvelle Vision pour le Développement Durable</strong> est
            une association officielle ancrée à Madibou — Brazzaville, dédiée
            à la jeunesse, à la production locale et à la protection de l'environnement.
          </p>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>10 Mars</strong>
              <span>2026 · Fondée</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <strong>4</strong>
              <span>Missions</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <strong>Arr.8</strong>
              <span>Madibou</span>
            </div>
          </div>

          <div className={styles.actions}>
            <Link href="/#missions" className={styles.btnPrimary}>
              Découvrir nos missions
            </Link>
            <Link href="/contact" className={styles.btnOutline}>
              Nous rejoindre
            </Link>
          </div>
        </div>

        {/* DROITE */}
        <div className={styles.right}>
          <div className={styles.logoRing}>
            <Image
              src="/logo.jpg"
              alt="Logo NVDD"
              width={270}
              height={270}
              className={styles.logoImage}
              priority
            />
          </div>
          <div className={styles.logoBadge}>
            ✓ Association officielle — Récépissé N° 0077
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoCardHeader}>
              <span className={styles.infoIcon}>🏛️</span>
              <div>
                <strong>Récépissé officiel</strong>
                <span>Ministère de l'Intérieur · Brazzaville</span>
              </div>
            </div>
            <div className={styles.infoRows}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Sigle</span>
                <span className={styles.infoValue}>N.V.D.D</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Récépissé</span>
                <span className={styles.infoValue}>N° 0077/26/MID/DBZV</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Siège</span>
                <span className={styles.infoValue}>Madibou, Arr.8 — Brazzaville</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Date officielle</span>
                <span className={styles.infoValue}>27 Avril 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="/#missions" className={styles.scrollHint} aria-label="Défiler">
        <span>Défiler</span>
        <div className={styles.scrollArrow} />
      </a>
    </section>
  )
}
