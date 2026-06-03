import Image from 'next/image'
import styles from './about.module.css'

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <Image src="/logo.jpg" alt="Logo NVDD" width={100} height={100} className={styles.heroLogo} />
        <div className={styles.tag}>Notre histoire</div>
        <h1>Nouvelle Vision pour le<br /><em>Développement Durable</em></h1>
        <p>Association officielle reconnue par l'État congolais — Brazzaville, 2026</p>
      </div>

      <div className={styles.container}>
        <section className={styles.block}>
          <h2>Notre histoire</h2>
          <p>La <strong>Nouvelle Vision pour le Développement Durable (N.V.D.D)</strong> est née de la volonté collective de jeunes citoyens engagés de l'arrondissement 8 Madibou à Brazzaville. Face aux défis socio-économiques et environnementaux de leur territoire, ils ont décidé de s'organiser, de se structurer et d'agir collectivement.</p>
          <p>Créée officiellement le <strong>10 mars 2026</strong> et agréée par le Préfet du Département de Brazzaville le 27 avril 2026, notre association est reconnue sous le récépissé N° 0077/26/MID/DBZV/SG/DDAT/SR.</p>
        </section>

        <section className={styles.block}>
          <h2>Notre vision</h2>
          <p>Nous croyons que le développement durable commence par la base : la jeunesse formée, les communautés autonomes, et un environnement préservé. Notre association agit comme un catalyseur pour libérer et amplifier les ressources que chaque communauté porte en elle.</p>
        </section>

        <section className={styles.block}>
          <h2>Informations officielles</h2>
          <div className={styles.infoGrid}>
            {[
              ['Dénomination', 'Nouvelle Vision pour le Développement Durable'],
              ['Sigle', 'N.V.D.D'],
              ['Date de création', '10 mars 2026'],
              ['Récépissé N°', '0077/26/MID/DBZV/SG/DDAT/SR'],
              ['Date du récépissé', '27 Avril 2026'],
              ['Signataire', 'Gilbert Mouanda-Mouanda, Préfet de Brazzaville'],
              ['Siège social', 'N°07, rue Brigitte Miakayizila, Quartier Mayanga, Arrondissement 8 Madibou, Brazzaville'],
              ['Caractère', 'Socio-économique et environnemental'],
            ].map(([l, v]) => (
              <div key={l} className={styles.infoItem}>
                <span>{l}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
