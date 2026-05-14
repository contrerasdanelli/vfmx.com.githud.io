// Services.jsx — 6 product cards in editorial numbered grid
const SERVICES = [
  { num: '01', icon: 'shield',       title: 'Seguro de Vida',
    body: 'La herencia que llega antes que cualquier otra. Cobertura por fallecimiento, invalidez y enfermedades graves.' },
  { num: '02', icon: 'heart-pulse',  title: 'Gastos Médicos Mayores',
    body: 'Para los eventos que no avisan. Acceso a hospitales y especialistas privados sin descapitalizarte.' },
  { num: '03', icon: 'landmark',     title: 'Plan de Retiro',
    body: 'Ahorro privado complementario al IMSS. Construye la pensión que tú decides tener.' },
  { num: '04', icon: 'trending',     title: 'Inversión Patrimonial',
    body: 'Vehículos de ahorro programado que crecen con disciplina y horizonte.' },
  { num: '05', icon: 'file',         title: 'Modalidad 40',
    body: 'Estrategia legal para incrementar tu pensión del IMSS antes de jubilarte.' },
  { num: '06', icon: 'piggy',        title: 'Asesoría AFORE',
    body: 'Orientación sobre tu cuenta individual y tus aportaciones, en alianza con especialistas.' },
];

const servicesStyles = {
  wrap: { background: 'var(--bone)', borderTop: '1px solid var(--ink-12)' },
  head: { marginBottom: 56, maxWidth: 720 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
          borderTop: '1px solid var(--ink-12)', borderLeft: '1px solid var(--ink-12)' },
  card: {
    padding: '36px 32px', borderRight: '1px solid var(--ink-12)',
    borderBottom: '1px solid var(--ink-12)',
    background: 'var(--bone)', display: 'flex', flexDirection: 'column', gap: 18,
    minHeight: 280, position: 'relative', cursor: 'pointer',
    transition: 'background 180ms var(--ease-soft)',
  },
  num: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 20, color: 'var(--gold)', fontWeight: 400,
  },
  icon: { color: 'var(--olive)', marginBottom: 4 },
  title: {
    fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 1.12,
    color: 'var(--ink)', fontWeight: 500, letterSpacing: '-0.01em',
  },
  body: { fontSize: 15, lineHeight: 1.6, color: 'var(--ink-60)', flex: 1 },
  more: {
    fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase',
    color: 'var(--ink)', fontWeight: 600, display: 'inline-flex',
    alignItems: 'center', gap: 8, marginTop: 'auto',
  },
};

const ServiceCard = ({ s }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div style={{...servicesStyles.card, background: hover ? 'var(--paper)' : 'var(--bone)'}}
         onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
        <span style={servicesStyles.num}>{s.num}</span>
        <span style={servicesStyles.icon}><Icon name={s.icon} size={26}/></span>
      </div>
      <h3 style={servicesStyles.title}>{s.title}</h3>
      <p style={servicesStyles.body}>{s.body}</p>
      <span style={servicesStyles.more}>
        Conocer
        <Icon name="arrow" size={14}/>
      </span>
    </div>
  );
};

const Services = () => (
  <section id="services" style={servicesStyles.wrap}>
    <div className="container">
      <div style={servicesStyles.head}>
        <div className="kicker-row">
          <span style={{fontSize:12, letterSpacing:'0.24em', textTransform:'uppercase', color:'var(--ink-60)', fontWeight:500}}>
            01 · Servicios
          </span>
          <span className="line"></span>
        </div>
        <h2 style={{fontFamily:'var(--font-display)', fontSize:48, lineHeight:1.1, fontWeight:500, letterSpacing:'-0.015em', margin:0}}>
          Seis líneas de trabajo,
          <br/><em style={{color:'var(--olive)', fontWeight:400}}>una sola conversación.</em>
        </h2>
      </div>
      <div style={servicesStyles.grid}>
        {SERVICES.map((s) => <ServiceCard key={s.num} s={s}/>)}
      </div>
    </div>
  </section>
);

Object.assign(window, { Services });
