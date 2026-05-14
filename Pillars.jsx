// Pillars.jsx — 7 pillars as a vertical editorial list on olive
const PILLARS = [
  ['01', 'Justicia',     'Recomendar lo que conviene al cliente, no lo que paga más al asesor.'],
  ['02', 'Juicio',       'Pesar cada decisión a la luz del contexto familiar y financiero.'],
  ['03', 'Equidad',      'Mismos criterios y misma claridad para todos, sin importar el monto.'],
  ['04', 'Sabiduría',    'Estudio constante. Las pólizas cambian; el aprendizaje también.'],
  ['05', 'Prudencia',    'No sobrevender. No subvender. Cubrir el riesgo real.'],
  ['06', 'Inteligencia', 'Diseñar coberturas que se adaptan a la vida, no al revés.'],
  ['07', 'Amor',         'Hacer este trabajo porque mi hija merece un mundo mejor protegido.'],
];

const pillarStyles = {
  wrap: { background: 'var(--olive)', color: 'var(--bone)' },
  head: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, marginBottom: 64, alignItems: 'end' },
  kicker: {
    fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'rgba(246,242,234,0.65)', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24,
  },
  rule: { width: 32, height: 1, background: 'var(--gold)' },
  h2: {
    fontFamily: 'var(--font-display)', fontWeight: 500,
    fontSize: 56, lineHeight: 1.05, letterSpacing: '-0.02em',
    color: 'var(--bone)', margin: 0,
  },
  blurb: {
    fontSize: 16, lineHeight: 1.65, color: 'rgba(246,242,234,0.75)',
    maxWidth: 440,
  },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  row: {
    display: 'grid', gridTemplateColumns: '60px 1fr 2fr',
    gap: 32, padding: '28px 0',
    borderBottom: '1px solid rgba(246,242,234,0.18)', alignItems: 'baseline',
  },
  num: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 22, color: 'var(--gold)', fontWeight: 400,
  },
  name: {
    fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 500,
    letterSpacing: '-0.015em', color: 'var(--bone)',
  },
  desc: {
    fontSize: 15, lineHeight: 1.65, color: 'rgba(246,242,234,0.72)',
  },
};

const Pillars = () => (
  <section id="pillars" style={pillarStyles.wrap}>
    <div className="container">
      <div style={pillarStyles.head}>
        <div>
          <div style={pillarStyles.kicker}>
            <span style={pillarStyles.rule}></span>
            02 · Nuestra columna vertebral
          </div>
          <h2 style={pillarStyles.h2}>Los siete pilares.</h2>
        </div>
        <p style={pillarStyles.blurb}>
          No son valores decorativos. Son los criterios que aplico cada vez que reviso una propuesta,
          una póliza, o una llamada difícil.
        </p>
      </div>
      <ul style={pillarStyles.list}>
        {PILLARS.map(([n, name, desc], i) => (
          <li key={n} style={{...pillarStyles.row, borderBottom: i === PILLARS.length-1 ? 0 : '1px solid rgba(246,242,234,0.18)'}}>
            <span style={pillarStyles.num}>{n}</span>
            <span style={pillarStyles.name}>{name}</span>
            <span style={pillarStyles.desc}>{desc}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

Object.assign(window, { Pillars });
