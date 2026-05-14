// Hero.jsx — editorial hero, headline + portrait placeholder
const heroStyles = {
  wrap: { padding: '80px 0 120px', position: 'relative' },
  grid: {
    display: 'grid', gridTemplateColumns: '1.2fr 1fr',
    gap: 64, alignItems: 'center',
  },
  kicker: {
    fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32,
  },
  rule: { width: 32, height: 1, background: 'var(--gold)' },
  h1: {
    fontFamily: 'var(--font-display)', fontWeight: 500,
    fontSize: 'clamp(48px, 6.5vw, 88px)', lineHeight: 1.04,
    letterSpacing: '-0.02em', color: 'var(--ink)',
    margin: '0 0 32px', textWrap: 'balance',
  },
  accent: { fontStyle: 'italic', color: 'var(--olive)', fontWeight: 400 },
  sub: {
    fontSize: 19, lineHeight: 1.55, color: 'var(--ink-80)',
    maxWidth: 520, marginBottom: 40,
  },
  ctas: { display: 'flex', gap: 16, flexWrap: 'wrap' },
  imgWrap: {
    aspectRatio: '4 / 5', position: 'relative', overflow: 'hidden',
    background: 'var(--olive)',
  },
  imgInner: {
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse at 30% 30%, #4A5D3A 0%, #3A4A2E 55%, #252F1C 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexDirection: 'column', gap: 24,
  },
  imgLogo: { width: 140, height: 140, opacity: 0.95 },
  imgWordmark: {
    fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--bone)',
    fontWeight: 500, letterSpacing: '0.01em',
  },
  imgTagline: {
    fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase',
    color: 'rgba(184,146,74,0.9)', fontWeight: 600,
  },
  imgCorner: {
    position: 'absolute', top: 20, right: 20,
    fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'rgba(246,242,234,0.5)', fontWeight: 500,
    fontFamily: 'var(--font-body)',
  },
  imgCornerL: {
    position: 'absolute', bottom: 20, left: 20,
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 14, color: 'rgba(184,146,74,0.7)',
  },
  badge: {
    position: 'absolute', left: 0, bottom: 0,
    background: 'var(--bone)', padding: '14px 18px',
    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--ink)', fontWeight: 600,
    display: 'flex', alignItems: 'center', gap: 10,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 999, background: 'var(--gold)' },
};

const Hero = ({ onBook }) => (
  <section style={heroStyles.wrap} id="top">
    <div className="container">
      <div style={heroStyles.grid}>
        <div>
          <div style={heroStyles.kicker}>
            <span style={heroStyles.rule}></span>
            Agente Intermediario de Seguros
          </div>
          <h1 style={heroStyles.h1}>
            Proteger lo que amas <br/>
            no es un trámite. <br/>
            <span style={heroStyles.accent}>Es una decisión.</span>
          </h1>
          <p style={heroStyles.sub}>
            Acompaño a familias mexicanas en su planeación de vida, retiro y patrimonio.
            Sin scripts, sin presión. Una conversación a la vez.
          </p>
          <div style={heroStyles.ctas}>
            <button className="btn btn-primary" onClick={onBook}>
              <Icon name="calendar" size={18}/>
              Agenda una conversación
            </button>
            <a className="btn btn-ghost" href="#services">
              Ver servicios
            </a>
            <a className="btn btn-link" href="#historia"
               onClick={(e) => {
                 e.preventDefault();
                 const el = document.getElementById('historia');
                 if (el) {
                   const top = el.getBoundingClientRect().top + window.scrollY - 72;
                   window.scrollTo({ top, behavior: 'smooth' });
                 }
               }}>
              Leer la historia →
            </a>
          </div>
        </div>
        <div style={heroStyles.imgWrap}>
          <div style={heroStyles.imgInner}>
            <img src="../../assets/logo-bone.svg" alt="" style={heroStyles.imgLogo}/>
            <div style={heroStyles.imgWordmark}>Visión Financiera</div>
            <div style={heroStyles.imgTagline}>MX · Est. 2026</div>
          </div>
          <div style={heroStyles.imgCorner}>VFM</div>
          <div style={heroStyles.imgCornerL}>"Proteger es decidir."</div>
          <div style={heroStyles.badge}>
            <span style={heroStyles.badgeDot}></span>
            Agente Intermediario de Seguros
          </div>
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { Hero });
