import React, { useState } from 'react'
import MapView from './components/Map'
import Sidebar from './components/Sidebar'
import { useTranslation } from 'react-i18next'
import './styles.css'

export default function App(){
  const { t, i18n } = useTranslation()
  const [lang, setLang] = useState(i18n.language || 'pt')
  const toggleLang = ()=>{
    const next = (i18n.language && i18n.language.startsWith('pt')) ? 'en' : 'pt'
    i18n.changeLanguage(next)
    setLang(next)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">Safe trip Rio de Janeiro</div>
        <div className="controls">
          <button onClick={toggleLang} className="btn">{lang==='pt'?'PT':'EN'}</button>
        </div>
      </header>
      <main className="main">
        <Sidebar />
        <MapView />
      </main>
      <footer className="footer">© 2025 Safe trip Rio de Janeiro</footer>
    </div>
  )
}
