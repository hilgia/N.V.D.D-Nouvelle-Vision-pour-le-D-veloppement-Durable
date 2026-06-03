import Image from 'next/image'
import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topBar} />
      <div className={styles.container}>
        <div className={styles.top}>

          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <Image src="/logo.jpg" alt="Logo NVDD" width={48} height={48} className={styles.logoImg} />
              <div>
                <strong>N.V.D.D</strong>
                <span>Nouvelle Vision · D.D</span>
              </div>
            </div>
            <p>Association socio-économique et environnementale reconnue par l'État congolais. Agréée le 27 avril 2026, Brazzaville.</p>
            <div className={styles.flags}>
              <span className={styles.f1} /><span className={styles.f2} /><span className={styles.f3} />
            </div>
          </div>

          {/* Col 1 */}
          <div className={styles.col}>
            <h4>Association</h4>
            <ul>
              <li><Link href="/#missions">Nos Missions</Link></li>
              <li><Link href="/about">À Propos</Link></li>
              <li><Link href="/#territoire">Notre Siège</Link></li>
              <li><Link href="/about">Récépissé officiel</Link></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div className={styles.col}>
            <h4>Participer</h4>
            <ul>
              <li><Link href="/contact">Adhérer</Link></li>
              <li><Link href="/contact">Bénévolat</Link></li>
              <li><Link href="/contact">Partenariats</Link></li>
              <li><Link href="/contact">Proposer un projet</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className={styles.col}>
            <h4>Contact</h4>
            <ul>
              <li><Link href="/contact">Nous écrire</Link></li>
              <li><span>N°07, rue Brigitte Miakayizila</span></li>
              <li><span>Mayanga · Arr. 8 Madibou</span></li>
              <li><span>Brazzaville, Congo</span></li>
            </ul>
          </div>

        </div>

        <div className={styles.bottom}>
          <p>© 2026 N.V.D.D — Tous droits réservés</p>
          <span>Récépissé N° 0077/26/MID/DBZV/SG/DDAT/SR · République du Congo</span>
        </div>
      </div>
    </footer>
  )
}
