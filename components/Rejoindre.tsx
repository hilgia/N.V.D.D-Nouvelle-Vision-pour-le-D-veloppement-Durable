import Link from 'next/link'
import styles from './Rejoindre.module.css'

const cards = [
  { icon: '🤝', title: 'Devenir membre', desc: "Adhérez et participez activement à nos activités, projets et décisions collectives au sein de la communauté." },
  { icon: '💡', title: 'Proposer un projet', desc: "Vous avez une idée qui peut bénéficier à la communauté ? Soumettez votre projet et collaborons pour le concrétiser." },
  { icon: '🌍', title: 'Partenariat', desc: "ONG, entreprise ou institution, unissons nos forces pour amplifier l'impact de nos actions sur le territoire." },
]

export default function Rejoindre() {
  return (
    <section className={styles.section} id="rejoindre">
      <div className={styles.bg} />
      <div className={styles.container}>
        <div className={styles.tag}>Ensemble</div>
        <h2 className={styles.title}>
          Rejoignez le <em>mouvement</em>
        </h2>
        <p className={styles.subtitle}>
          Vous êtes jeune, engagé(e), passionné(e) par le développement de votre communauté ?
          La N.V.D.D vous accueille. Ensemble, bâtissons un avenir meilleur pour Madibou et Brazzaville.
        </p>

        <div className={styles.cards}>
          {cards.map((c) => (
            <div key={c.title} className={styles.card}>
              <div className={styles.cardIcon}>{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <Link href="/contact" className={styles.btnPrimary}>Adhérer maintenant</Link>
          <Link href="/contact" className={styles.btnOutline}>Nous contacter</Link>
        </div>
      </div>
    </section>
  )
}
