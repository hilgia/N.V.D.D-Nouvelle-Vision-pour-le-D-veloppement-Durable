import styles from './Missions.module.css'

const missions = [
  {
    num: '01',
    icon: '🎓',
    tag: 'Jeunesse · Formation',
    title: 'Formation qualifiante & Entrepreneuriat',
    desc: "Renforcer les capacités des jeunes dans les domaines de l'entrepreneuriat et de l'agropastoral pour créer une génération autonome et productive.",
    color: '#E8F5E9',
  },
  {
    num: '02',
    icon: '🌾',
    tag: 'Économie · Production',
    title: 'Projets collectifs de production locale',
    desc: 'Mettre en place des initiatives communautaires pour renforcer la production locale et développer l\'autonomie économique des quartiers.',
    color: '#F1F8E9',
  },
  {
    num: '03',
    icon: '⚖️',
    tag: 'Sensibilisation · Égalité',
    title: 'Développement durable & Égalité des chances',
    desc: "Organiser des campagnes sur les thèmes du développement durable, de l'inclusion sociale et de l'égalité des chances pour toutes et tous.",
    color: '#E8F5E9',
  },
  {
    num: '04',
    icon: '🌿',
    tag: 'Environnement · Écologie',
    title: "Protection & préservation de l'environnement",
    desc: "Contribuer à la protection de l'environnement par la promotion d'activités écologiques, de reboisement et de sensibilisation aux enjeux climatiques.",
    color: '#F1F8E9',
  },
]

export default function Missions() {
  return (
    <section className={styles.section} id="missions">
      <div className={styles.container}>

        {/* En-tête */}
        <div className={styles.header}>
          <div className={styles.tag}>Nos objectifs</div>
          <h2 className={styles.title}>
            Quatre missions,<br />
            <em>un seul engagement</em>
          </h2>
          <p className={styles.subtitle}>
            La N.V.D.D agit sur quatre domaines clés pour bâtir
            un développement humain, durable et inclusif à Brazzaville.
          </p>
        </div>

        {/* Grille des missions */}
        <div className={styles.grid}>
          {missions.map((m) => (
            <div key={m.num} className={styles.card} style={{ '--card-bg': m.color } as React.CSSProperties}>
              <div className={styles.cardTop}>
                <span className={styles.cardNum}>{m.num}</span>
                <span className={styles.cardTag}>{m.tag}</span>
              </div>
              <div className={styles.iconWrap}>{m.icon}</div>
              <h3 className={styles.cardTitle}>{m.title}</h3>
              <p className={styles.cardDesc}>{m.desc}</p>
              <div className={styles.cardLine} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
