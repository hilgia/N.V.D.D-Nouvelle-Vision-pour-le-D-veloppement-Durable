import styles from './Territoire.module.css'

export default function Territoire() {
  return (
    <section className={styles.section} id="territoire">
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.tag}>Notre ancrage</div>
          <h2 className={styles.title}>
            Enracinés à <em>Madibou,</em><br />
            Brazzaville
          </h2>
          <p>
            La N.V.D.D est profondément ancrée dans le tissu social
            de l'<strong>arrondissement 8 Madibou</strong>, l'un des
            arrondissements les plus dynamiques de Brazzaville.
          </p>
          <p>
            C'est de ce territoire que nous rayonnons, c'est ici que
            nos actions prennent vie, pour ses habitants — en particulier
            les jeunes.
          </p>

          <div className={styles.addressCard}>
            <div className={styles.addrIcon}>📍</div>
            <div>
              <strong>Siège social</strong>
              <span>N°07, rue Brigitte Miakayizila<br />
              Quartier Mayanga · Arrondissement 8 Madibou<br />
              Brazzaville, République du Congo</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.mapBox}>
            <div className={styles.mapPattern} />
            <div className={styles.mapDots} />
            <div className={styles.mapContent}>
              <div className={styles.pinPulse}>
                <div className={styles.pinDot} />
              </div>
              <div className={styles.mapLabel}>
                <span className={styles.mapCity}>Madibou · Brazzaville</span>
                <span className={styles.mapSub}>Arrondissement 8 · N.V.D.D</span>
                <div className={styles.mapFlag}>🇨🇬 République du Congo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
