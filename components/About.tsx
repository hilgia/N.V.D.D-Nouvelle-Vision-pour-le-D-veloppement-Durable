import Image from 'next/image'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.section} id="apropos">
      <div className={styles.container}>

        {/* GAUCHE — Carte officielle */}
        <div className={styles.left}>
          <div className={styles.docCard}>
            <div className={styles.docHeader}>
              <Image src="/logo.jpg" alt="Logo NVDD" width={60} height={60} className={styles.docLogo} />
              <div>
                <strong>N.V.D.D</strong>
                <span>Nouvelle Vision pour le Développement Durable</span>
              </div>
            </div>

            <div className={styles.docFields}>
              {[
                { label: 'Sigle officiel', value: 'N.V.D.D', highlight: true },
                { label: 'Date de création', value: '10 mars 2026' },
                { label: 'Récépissé N°', value: '0077/26/MID/DBZV/SG/DDAT/SR' },
                { label: 'Siège social', value: 'N°07, rue Brigitte Miakayizila, Mayanga, Arr. 8 Madibou — Brazzaville' },
                { label: 'Caractère', value: 'Socio-économique & Environnemental' },
                { label: 'Agrément délivré par', value: 'Le Préfet de Brazzaville — Gilbert Mouanda-Mouanda' },
              ].map((f) => (
                <div key={f.label} className={styles.docField}>
                  <span className={styles.fieldLabel}>{f.label}</span>
                  <span className={`${styles.fieldValue} ${f.highlight ? styles.fieldHighlight : ''}`}>
                    {f.value}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.docFooter}>
              <span>✓</span>
              <span>Association officiellement reconnue · 27 Avr. 2026</span>
            </div>
          </div>
        </div>

        {/* DROITE — Texte */}
        <div className={styles.right}>
          <div className={styles.tag}>Qui sommes-nous</div>
          <h2 className={styles.title}>
            Née de <em>l'engagement</em><br />
            de la jeunesse<br />
            congolaise
          </h2>
          <p>
            La <strong>Nouvelle Vision pour le Développement Durable</strong> est
            une association à caractère socio-économique et environnemental,
            officiellement créée le 10 mars 2026 et reconnue par l'État congolais.
          </p>
          <p>
            Implantée au cœur de l'arrondissement 8 Madibou à Brazzaville,
            notre association mobilise les jeunes, les familles et les acteurs
            locaux autour de projets concrets pour un développement humain et durable.
          </p>
          <p>
            Nous croyons que <strong>chaque communauté porte en elle les ressources
            de son propre développement</strong>. Notre rôle est de les libérer,
            les organiser et les amplifier.
          </p>

          <div className={styles.values}>
            {['Entrepreneuriat', 'Agropastoral', 'Production locale', 'Égalité', 'Écologie', 'Jeunesse'].map((v) => (
              <span key={v} className={styles.valueChip}>{v}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
