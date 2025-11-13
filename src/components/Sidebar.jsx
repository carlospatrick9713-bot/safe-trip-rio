import React from 'react'
import { useTranslation } from 'react-i18next'
import pois from '../data/pois.json'

export default function Sidebar(){
  const { t } = useTranslation()
  return (
    <aside className="sidebar">
      <h3>{t('mapTitle')}</h3>
      <p className="muted">{t('layers')}</p>

      <div className="section">
        <h4>{t('nextAlerts')}</h4>
        <ul>
          <li>Operação policial em Complexo do Alemão — evite (demo)</li>
          <li>Manifestação na Av. Rio Branco — rotas alternativas</li>
        </ul>
      </div>

      <div className="section">
        <h4>Pontos turísticos</h4>
        <ul>
          {pois.map(p=> <li key={p.id}>{p.title}</li>)}
        </ul>
      </div>

      <div className="actions">
        <button className="btn primary">{t('safeRoute')}</button>
        <button className="btn ghost">{t('report')}</button>
      </div>
    </aside>
  )
}
