'use client'
import { useState } from 'react'
import styles from './contact.module.css'

const WA_NUM1 = '24206959147'
const WA_NUM2 = '24206424499'

export default function ContactPage() {
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [contact, setContact] = useState('')
  const [objet, setObjet] = useState("Adhésion à l'association")
  const [message, setMessage] = useState('')
  const [choix, setChoix] = useState('')

  const handleSend = () => {
    if (!prenom || !message) { alert('Remplissez au moins le prénom et le message.'); return }
    if (!choix) { alert('Choisissez un numéro WhatsApp.'); return }
    const texte =
      `Bonjour N.V.D.D 👋\n\n` +
      `*Nom :* ${prenom} ${nom}\n` +
      `*Contact :* ${contact}\n` +
      `*Objet :* ${objet}\n\n` +
      `*Message :*\n${message}`
    window.open(`https://wa.me/${choix}?text=${encodeURIComponent(texte)}`, '_blank')
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.tag}>Nous écrire</div>
        <h1>Rejoignez le <em>mouvement</em></h1>
        <p>Adhésion, partenariat, bénévolat ou simple question — nous sommes à votre écoute.</p>
      </div>

      <div className={styles.container}>
        {/* Infos */}
        <div className={styles.info}>
          <h2>Coordonnées</h2>
          {[
            { icon: '📍', label: 'Adresse', value: 'N°07, rue Brigitte Miakayizila, Quartier Mayanga, Arrondissement 8 Madibou, Brazzaville' },
            { icon: '🏛️', label: 'Statut légal', value: 'Association reconnue — Récépissé N° 0077/26' },
            { icon: '📅', label: 'Fondée le', value: '10 mars 2026' },
            { icon: '🌿', label: 'Caractère', value: 'Socio-économique & Environnemental' },
          ].map((i) => (
            <div key={i.label} className={styles.infoRow}>
              <span className={styles.infoIcon}>{i.icon}</span>
              <div>
                <label>{i.label}</label>
                <span>{i.value}</span>
              </div>
            </div>
          ))}

          <div className={styles.waSection}>
            <p className={styles.waTitle}>📲 WhatsApp direct</p>
            <a href={`https://wa.me/${WA_NUM1}`} target="_blank" rel="noopener noreferrer" className={styles.waBtn}>
              💬 +242 06 959 1475
            </a>
            <a href={`https://wa.me/${WA_NUM2}`} target="_blank" rel="noopener noreferrer" className={styles.waBtn}>
              💬 +242 06 424 49 99
            </a>
          </div>
        </div>

        {/* Formulaire WhatsApp */}
        <div className={styles.form}>
          <div className={styles.formHeader}>
            <span>💬</span>
            <div>
              <strong>Envoyer via WhatsApp</strong>
              <span>Remplissez le formulaire et envoyez directement</span>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.group}>
              <label>Prénom *</label>
              <input type="text" placeholder="Jean" value={prenom} onChange={e => setPrenom(e.target.value)} />
            </div>
            <div className={styles.group}>
              <label>Nom</label>
              <input type="text" placeholder="Moukamba" value={nom} onChange={e => setNom(e.target.value)} />
            </div>
          </div>
          <div className={styles.group}>
            <label>Email ou téléphone</label>
            <input type="text" placeholder="email@exemple.com" value={contact} onChange={e => setContact(e.target.value)} />
          </div>
          <div className={styles.group}>
            <label>Objet</label>
            <select value={objet} onChange={e => setObjet(e.target.value)}>
              <option>Adhésion à l'association</option>
              <option>Proposition de partenariat</option>
              <option>Bénévolat</option>
              <option>Information générale</option>
              <option>Autre</option>
            </select>
          </div>
          <div className={styles.group}>
            <label>Message *</label>
            <textarea rows={4} placeholder="Votre message…" value={message} onChange={e => setMessage(e.target.value)} />
          </div>

          <div className={styles.group}>
            <label>Choisir le numéro WhatsApp</label>
            <div className={styles.numChoix}>
              <button type="button" className={`${styles.numBtn} ${choix === WA_NUM1 ? styles.numBtnActive : ''}`} onClick={() => setChoix(WA_NUM1)}>
                +242 06 959 1475
              </button>
              <button type="button" className={`${styles.numBtn} ${choix === WA_NUM2 ? styles.numBtnActive : ''}`} onClick={() => setChoix(WA_NUM2)}>
                +242 06 424 49 99
              </button>
            </div>
          </div>

          <button type="button" className={styles.submit} onClick={handleSend}>
            Envoyer sur WhatsApp →
          </button>
        </div>
      </div>
    </div>
  )
}
