import { weatherDescription } from '../../services/weatherService'

export default function WeatherCard({ weather, locationLabel, language }) {
  const L = (bn,en) => language === 'bn' ? bn : en
  const { status, data, refresh } = weather
  const fmt = (n, unit) => Number.isFinite(n) ? `${Math.round(n)}${unit}` : '—'
  return <section className="dashboard-card live-weather" aria-busy={status === 'loading' || status === 'refreshing'}>
    <div className="weather-title"><h2>🌦️ {L('নমুনা আবহাওয়া','Demo weather forecast')}</h2><button type="button" className="outline-action" onClick={refresh} disabled={['loading','refreshing'].includes(status)}>{L('↻ নমুনা দেখুন','↻ Refresh demo')}</button></div>
    <p className="field-note">📍 {locationLabel} · {L('স্থানীয় নমুনা তথ্য — আসল পূর্বাভাস নয়','Local sample data — not a real forecast')}</p>
    {['loading','refreshing'].includes(status) && <p role="status">{L('নমুনা আবহাওয়া আসছে…','Loading demo weather…')}</p>}
    {['error','stale'].includes(status) && <p role="alert" className="notice">{L('নমুনা আবহাওয়া পাওয়া যায়নি। আবার চেষ্টা করুন।','Demo weather unavailable. Please retry.')}</p>}
    {data && <>
      <div className="weather-current">
        <div><span>{weatherDescription(data.current.code)[0]}</span><strong>{fmt(data.current.temperature,'°C')}</strong></div>
        <div>💧 {L('আর্দ্রতা','Humidity')} <b>{fmt(data.current.humidity,'%')}</b></div>
        <div>💨 {L('বাতাস','Wind')} <b>{fmt(data.current.wind,' km/h')}</b></div>
      </div>
      <div className="weather-cards">{data.days.map((day,i) => {
        const [icon,bn,en] = weatherDescription(day.code)
        return <div className="weather-item" key={day.date}><strong>{[L('আজ','Today'),L('কাল','Tomorrow'),L('পরশু','Day 3')][i]}</strong><span aria-hidden="true">{icon}</span><small>{L(bn,en)}</small><strong>{fmt(day.low,'°')} – {fmt(day.high,'°')}</strong><small>☔ {fmt(day.rain,'%')}</small></div>
      })}</div>
      <p className="field-note">{L('নমুনা তৈরির সময়','Sample generated')}: {data.current.time?.replace('T',' ')} (BDT)</p>
    </>}
    <p className="field-note">{L('উৎস','Source')}: {L('স্থানীয় কাল্পনিক তথ্য','Fictional local values')} · {L('বাস্তব চাষ বা স্প্রের সিদ্ধান্তে ব্যবহার করবেন না।','Do not use for real farming or spraying decisions.')}</p>
  </section>
}
