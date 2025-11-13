import React from 'react'
import { GoogleMap, Marker, Polygon, useJsApiLoader } from '@react-google-maps/api'
import pois from '../data/pois.json'
import zones from '../data/zones.json'
import { useTranslation } from 'react-i18next'

const containerStyle = { width: '100%', height: '100%' }
const center = { lat: -22.9519, lng: -43.2105 }

export default function MapView(){
  const { t } = useTranslation()
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY || ''

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey
  })

  if(loadError) return <div className="map-placeholder">Erro ao carregar o mapa. Verifique a chave da API.</div>
  if(!isLoaded) return <div className="map-placeholder">Carregando mapa...</div>

  return (
    <div className="map-area">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={12}>
        {zones.map(z=> (
          <Polygon key={z.id} paths={z.coords} options={{
            fillColor: z.risk==='high'? 'rgba(239,68,68,0.35)' : z.risk==='medium' ? 'rgba(245,158,11,0.25)' : 'rgba(16,185,129,0.2)',
            strokeColor: z.risk==='high'? '#ef4444' : z.risk==='medium' ? '#f59e0b' : '#10b981',
            strokeWeight: 2
          }} />
        ))}

        {pois.map(p=> (
          <Marker key={p.id} position={{ lat: p.latitude, lng: p.longitude }} title={p.title} />
        ))}
      </GoogleMap>
      <div className="legend">
        <div><span className="dot green"/> {t('area_safe')}</div>
        <div><span className="dot yellow"/> {t('area_attention')}</div>
        <div><span className="dot red"/> {t('area_danger')}</div>
      </div>
    </div>
  )
}
