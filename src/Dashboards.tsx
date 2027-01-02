import { useEffect, useRef, useState, type ReactNode } from 'react'

const NAVY = '#003366', TEAL = '#008080', LIGHT = '#8fcaca'
const card = { background: '#fff', borderRadius: 8, padding: 12 }
const title = { fontSize: 9.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' as const, color: NAVY, marginBottom: 10 }
const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May']

// todos los datos son inventados
const wrap = { background: '#f3f4f7', borderRadius: 12, padding: 12, color: NAVY, fontFamily: 'Inter,sans-serif', height: '100%', display: 'flex', flexDirection: 'column' as const, gap: 8 }
const two = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }
const note = <div style={{ fontSize: 10, color: '#4b5563', marginTop: 'auto' }}>Ejemplo ilustrativo con datos inventados.</div>
const small = { fontSize: 9, textTransform: 'uppercase' as const, color: '#4b5563' }

// Marketing: tarjetas con variación, embudo y gráfico de área
export function Marketing() {
  const kpis = [['USD 8.400', 'Inversión', '+12 %'], ['1.260', 'Consultas', '+23 %'], ['USD 6,7', 'Costo x consulta', '−9 %']]
  const funnel: [string, string, number][] = [['Impresiones', '310.000', 100], ['Clics', '9.800', 76], ['Consultas', '1.260', 54], ['Ventas', '186', 34]]
  const nets: [string, number][] = [['Instagram', 45], ['Google', 35], ['Facebook', 20]]
  return (
    <div style={wrap}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 8 }}>
        {kpis.map(([v, l, d]) => (
          <div key={l} style={{ ...card, padding: 8 }}>
            <div style={small}>{l}</div>
            <div style={{ fontSize: 'clamp(13px,3.8vw,17px)', fontWeight: 700, whiteSpace: 'nowrap' }}>{v}</div>
            <div style={{ fontSize: 10, color: '#006d6d', fontWeight: 600 }}>{d}</div>
          </div>
        ))}
      </div>
      <div style={card}>
        <div style={title}>Embudo de la campaña</div>
        {funnel.map(([n, v, w], i) => (
          <div key={n} style={{ width: `${w}%`, minWidth: 170, margin: '0 auto 3px', padding: '6px 10px', borderRadius: 4, background: [NAVY, '#00557a', TEAL, LIGHT][i], color: i === 3 ? NAVY : '#fff', display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 11 }}>
            <span>{n}</span><strong>{v}</strong>
          </div>
        ))}
      </div>
      <div style={two}>
        <div style={card}>
          <div style={title}>Consultas por mes</div>
          <svg viewBox="0 0 200 80" width="100%" role="img" aria-label="Consultas de enero a mayo, en alza">
            <path d="M0,62 C25,58 30,48 50,50 S80,55 100,46 S135,28 150,30 S180,14 200,8 L200,80 L0,80 Z" fill={LIGHT} opacity="0.5" />
            <path d="M0,62 C25,58 30,48 50,50 S80,55 100,46 S135,28 150,30 S180,14 200,8" fill="none" stroke={TEAL} strokeWidth="2.5" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9 }}>{MONTHS.map(m => <span key={m}>{m}</span>)}</div>
        </div>
        <div style={card}>
          <div style={title}>Consultas por red</div>
          <div style={{ display: 'flex', height: 18, borderRadius: 4, overflow: 'hidden', marginBottom: 10 }}>
            {nets.map(([n, p], i) => <div key={n} style={{ width: `${p}%`, background: [NAVY, TEAL, LIGHT][i] }} />)}
          </div>
          {nets.map(([n, p], i) => <div key={n} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, lineHeight: 1.9 }}><span><span style={{ color: [NAVY, TEAL, LIGHT][i] }}>■</span> {n}</span><strong>{p} %</strong></div>)}
        </div>
      </div>
      {note}
    </div>
  )
}

// Stock: alertas, tabla con semáforo y medidor
export function Stock() {
  const rows: [string, string, string, 'Normal' | 'Bajo' | 'Crítico'][] = [['Producto A', '920', '68', 'Normal'], ['Producto B', '630', '45', 'Normal'], ['Producto C', '380', '21', 'Bajo'], ['Producto D', '130', '6', 'Crítico'], ['Producto E', '96', '5', 'Crítico']]
  const tone = { Normal: ['#d9f0ec', '#00605a'], Bajo: ['#fdf0cc', '#7a5200'], 'Crítico': ['#fbe0dc', '#9b2414'] }
  const cell = { padding: '7px 2px', borderTop: '1px solid #eef0f3', textAlign: 'right' as const }
  return (
    <div style={wrap}>
      <div style={{ background: '#fdf0cc', color: '#7a5200', borderRadius: 8, padding: '10px 12px', fontSize: 12, fontWeight: 600 }}>⚠ 2 productos se agotan en menos de una semana</div>
      <div style={card}>
        <div style={title}>Estado por producto</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
          <thead><tr style={small}><th style={{ textAlign: 'left' }}>Producto</th><th style={{ textAlign: 'right' }}>Stock</th><th style={{ textAlign: 'right' }}>Días</th><th style={{ textAlign: 'right' }}>Estado</th></tr></thead>
          <tbody>
            {rows.map(([n, q, d, e]) => (
              <tr key={n}>
                <td style={{ ...cell, textAlign: 'left' }}>{n}</td><td style={cell}>{q}</td><td style={cell}>{d}</td>
                <td style={cell}><span style={{ background: tone[e][0], color: tone[e][1], borderRadius: 999, padding: '2px 8px', fontSize: 10, fontWeight: 600 }}>{e}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={two}>
        <div style={{ ...card, textAlign: 'center' }}>
          <div style={title}>Depósito ocupado</div>
          <svg viewBox="0 0 120 68" width="100%" style={{ maxWidth: 170 }} role="img" aria-label="Depósito ocupado al 72 %">
            <path d="M10,60 A50,50 0 0 1 110,60" fill="none" stroke="#eef0f3" strokeWidth="13" />
            <path d="M10,60 A50,50 0 0 1 110,60" fill="none" stroke={TEAL} strokeWidth="13" pathLength="100" strokeDasharray="72 100" />
            <text x="60" y="60" textAnchor="middle" fontSize="19" fontWeight="700" fill={NAVY}>72 %</text>
          </svg>
        </div>
        <div style={{ ...card, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10 }}>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>42 días</div><div style={small}>Cobertura promedio</div></div>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>4,1x</div><div style={small}>Rotación anual</div></div>
        </div>
      </div>
      {note}
    </div>
  )
}

// Finanzas: resultado del mes en cascada, ingresos contra gastos y cobranzas
export function Finanzas() {
  // [nombre, monto, base, alto, color]
  const steps: [string, string, number, number, string][] = [['Ingresos', '120k', 0, 100, NAVY], ['Mercadería', '−42k', 65, 35, '#b4533c'], ['Sueldos', '−26k', 43, 22, '#b4533c'], ['Otros', '−14k', 31, 12, '#b4533c'], ['Ganancia', '38k', 0, 31, TEAL]]
  const due: [string, string, number][] = [['Al día', 'USD 14.200', 66], ['1 a 30 días', 'USD 5.100', 24], ['Más de 30', 'USD 2.200', 10]]
  return (
    <div style={wrap}>
      <div style={{ ...card, background: NAVY, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8, borderBottom: `2px solid ${TEAL}` }}>
        <div><div style={{ fontSize: 9, textTransform: 'uppercase', opacity: 0.8 }}>Ganancia del mes</div><div style={{ fontSize: 26, fontWeight: 300 }}>USD 38.000</div></div>
        <div style={{ fontSize: 11, textAlign: 'right' }}>Margen 32 %<br />+5 puntos vs. abril</div>
      </div>
      <div style={card}>
        <div style={title}>De ingresos a ganancia (USD)</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
          {steps.map(([n, v, base, tall, color]) => (
            <div key={n} style={{ flex: 1, textAlign: 'center', minWidth: 0 }}>
              <div style={{ height: 110, position: 'relative' }}><div style={{ position: 'absolute', left: '10%', right: '10%', bottom: `${base}%`, height: `${tall}%`, background: color, borderRadius: 3 }} /></div>
              <div style={{ fontSize: 10, fontWeight: 700, marginTop: 4 }}>{v}</div>
              <div style={{ fontSize: 9 }}>{n}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={two}>
        <div style={card}>
          <div style={title}>Ingresos y gastos</div>
          <svg viewBox="0 0 200 80" width="100%" role="img" aria-label="Los ingresos crecen más que los gastos">
            {[15, 40, 65].map(y => <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#eef0f3" />)}
            <polyline points="4,52 52,44 100,36 148,30 196,12" fill="none" stroke={TEAL} strokeWidth="3" />
            <polyline points="4,64 52,60 100,58 148,56 196,50" fill="none" stroke="#b4533c" strokeWidth="3" strokeDasharray="6 4" />
          </svg>
          <div style={{ fontSize: 9 }}><span style={{ color: TEAL }}>■</span> Ingresos <span style={{ color: '#b4533c', marginLeft: 6 }}>■</span> Gastos</div>
        </div>
        <div style={card}>
          <div style={title}>Por cobrar</div>
          {due.map(([n, v, w], i) => (
            <div key={n} style={{ marginBottom: 7, fontSize: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, marginBottom: 2 }}><span>{n}</span><strong>{v}</strong></div>
              <div style={{ height: 5, borderRadius: 3, background: '#eef0f3' }}><div style={{ width: `${w}%`, height: 5, borderRadius: 3, background: [TEAL, '#c98a00', '#b4533c'][i] }} /></div>
            </div>
          ))}
        </div>
      </div>
      {note}
    </div>
  )
}

// Maqueta de un bot de WhatsApp con formulario dentro del chat. Datos inventados.
export function Bot() {
  const bubble = { maxWidth: '88%', borderRadius: 10, padding: '7px 10px', fontSize: 11, lineHeight: 1.45 }
  const them = { ...bubble, background: '#fff', alignSelf: 'flex-start' as const }
  const me = { ...bubble, background: '#d9f0ec', alignSelf: 'flex-end' as const }
  const phone = { background: '#eaeef2', border: `5px solid ${NAVY}`, borderRadius: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column' as const }
  const bar = { background: NAVY, color: '#fff', padding: '8px 12px', fontSize: 11, fontWeight: 600 }
  const field = { background: '#fff', border: '1px solid #cbd3dc', borderRadius: 6, padding: '7px 9px', fontSize: 11 }
  return (
    <div style={wrap}>
      <div style={{ ...two, alignItems: 'stretch' }}>
        <div style={phone}>
          <div style={bar}>Escuela de ejemplo · Asistente</div>
          <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={me}>Hola, ¿quedan cupos para el curso inicial?</div>
            <div style={them}>¡Hola! Sí, quedan <strong>3 cupos</strong> los martes a las 18 h.</div>
            <div style={{ ...them, color: '#006d6d', fontWeight: 700, textAlign: 'center', alignSelf: 'stretch', maxWidth: '100%' }}>Completar inscripción</div>
            <div style={me}>¿Y hacen service de máquinas?</div>
            <div style={them}>Eso lleva cotización previa. Te paso con una persona del equipo.</div>
          </div>
        </div>
        <div style={phone}>
          <div style={bar}>Inscripción</div>
          <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>
            <div style={small}>Nombre</div><div style={field}>Ana Pérez</div>
            <div style={small}>Curso</div><div style={field}>Inicial</div>
            <div style={small}>Horario</div>
            <div style={{ ...field, borderColor: TEAL }}>◉ Martes 18 h</div>
            <div style={field}>○ Sábado 10 h</div>
            <div style={{ marginTop: 'auto', background: TEAL, color: '#fff', borderRadius: 999, textAlign: 'center', padding: 8, fontSize: 11, fontWeight: 700 }}>Confirmar</div>
          </div>
        </div>
      </div>
      <div style={{ ...card, fontSize: 11, textAlign: 'center' }}>Responde consultas, muestra cupos y deriva a una persona cuando hace falta.</div>
      {note}
    </div>
  )
}

export function Carousel({ slides }: { slides: [string, ReactNode][] }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const pointer = useRef('mouse')
  const lastHover = useRef(0)
  // con el dedo no hay "pasar por encima": al elegir uno, deja de rotar solo
  const stopOnTouch = () => { if (pointer.current === 'touch') setPlaying(false) }
  // solo con movimiento real y con una pausa entre saltos, para que no gire sin parar bajo el cursor quieto
  const hoverTo = (i: number) => {
    if (Date.now() - lastHover.current < 900) return
    lastHover.current = Date.now()
    go(i)
  }
  const [held, setHeld] = useState(false)
  const startX = useRef<number | null>(null)
  const go = (i: number) => setIndex((i + slides.length) % slides.length)

  useEffect(() => {
    if (!playing || held) return
    const timer = setTimeout(() => setIndex(i => (i + 1) % slides.length), 5000)
    return () => clearTimeout(timer)
  }, [index, playing, held, slides.length])

  return (
    <div aria-roledescription="carrusel" aria-label="Ejemplos de dashboards"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHeld(true) }}
      onPointerLeave={() => setHeld(false)}
      onPointerDown={e => { pointer.current = e.pointerType }}>
      <div className="carousel-tabs">
        {slides.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === index} onClick={() => { go(i); stopOnTouch() }}>{name}</button>
        ))}
      </div>
      <div className="coverflow"
        onPointerDown={e => { startX.current = e.clientX }}
        onPointerUp={e => {
          const dx = startX.current === null ? 0 : e.clientX - startX.current
          if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); stopOnTouch() }
          startX.current = null
        }}>
        {slides.map(([name, slide], i) => {
          // posición respecto del centro: -2 a 2, dando la vuelta
          const n = slides.length
          const pos = ((i - index + n + Math.floor(n / 2)) % n) - Math.floor(n / 2)
          return (
            <div key={name} className="coverflow-slide" data-pos={Math.max(-2, Math.min(2, pos))} aria-hidden={pos !== 0}
              onClick={() => { if (Math.abs(pos) === 1) { go(i); stopOnTouch() } }}
              onPointerMove={e => { if (Math.abs(pos) === 1 && e.pointerType === 'mouse') hoverTo(i) }}>
              <div className="coverflow-inner">{slide}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
