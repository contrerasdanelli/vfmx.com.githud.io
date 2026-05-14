// About.jsx — biography section with real portrait
const aboutStyles = {
  wrap: { background: 'var(--bone)' },
  grid: { display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 72, alignItems: 'start' },
  imgWrap: {
    aspectRatio: '4 / 5', background: 'var(--olive-soft)',
    position: 'relative', overflow: 'hidden',
    boxShadow: '0 24px 60px -28px rgba(14,15,12,0.20)',
  },
  img: {
    position: 'absolute', inset: 0, width: '100%', height: '100%',
    objectFit: 'cover', objectPosition: 'center top',
    filter: 'contrast(1.02)',
  },
  imgBadge: {
    position: 'absolute', left: 0, bottom: 0,
    background: 'var(--bone)', padding: '14px 18px',
    fontFamily: 'var(--font-body)',
    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--ink)', fontWeight: 600,
  },
  imgBadgeAccent: { color: 'var(--gold-deep)' },

  kicker: {
    fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24,
  },
  rule: { width: 32, height: 1, background: 'var(--gold)' },

  h2: {
    fontFamily: 'var(--font-display)', fontWeight: 500,
    fontSize: 52, lineHeight: 1.08, letterSpacing: '-0.02em',
    color: 'var(--ink)', margin: '0 0 28px',
  },

  leadQuote: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 24, lineHeight: 1.4, fontWeight: 400,
    color: 'var(--ink)', margin: '0 0 32px',
    paddingLeft: 20, borderLeft: '2px solid var(--gold)',
  },

  p: { fontSize: 16.5, lineHeight: 1.75, color: 'var(--ink-80)', marginBottom: 18 },
  strong: { color: 'var(--ink)', fontWeight: 600 },

  values: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 0, margin: '32px 0',
    borderTop: '1px solid var(--ink-12)', borderBottom: '1px solid var(--ink-12)',
  },
  valueCol: { padding: '20px 16px 20px 0' },
  valueLabel: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 20, color: 'var(--olive)', marginBottom: 4, fontWeight: 500,
  },
  valueDesc: { fontSize: 13, color: 'var(--ink-60)', lineHeight: 1.5 },

  background: {
    background: 'var(--paper)', border: '1px solid var(--ink-12)',
    padding: 28, marginTop: 32,
  },
  backgroundKicker: {
    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--gold-deep)', fontWeight: 600, marginBottom: 10,
  },
  backgroundText: { fontSize: 15, lineHeight: 1.7, color: 'var(--ink-80)', margin: 0 },

  close: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 22, color: 'var(--ink)', marginTop: 36, fontWeight: 500,
    lineHeight: 1.4,
  },
  closeName: {
    display: 'block', marginTop: 16,
    fontFamily: 'var(--font-body)', fontStyle: 'normal',
    fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 600,
  },
};

const About = () => (
  <section id="about" style={aboutStyles.wrap}>
    <div className="container">
      <div style={aboutStyles.grid}>
        <div>
          <div style={aboutStyles.imgWrap}>
            <img src="../../assets/portrait-asesora.png" alt="Retrato de la asesora" style={aboutStyles.img}/>
            <div style={aboutStyles.imgBadge}>
              Asesora · <span style={aboutStyles.imgBadgeAccent}>MX</span>
            </div>
          </div>
        </div>

        <div>
          <div style={aboutStyles.kicker}>
            <span style={aboutStyles.rule}></span>
            03 · Sobre mí
          </div>
          <h2 style={aboutStyles.h2}>
            Orientación humana, <em style={{color:'var(--olive)', fontWeight:400}}>decisiones claras.</em>
          </h2>

          <p style={aboutStyles.leadQuote}>
            Acompaño a las personas a tomar decisiones más claras y estratégicas
            para proteger su presente y construir su futuro.
          </p>

          <p style={aboutStyles.p}>
            Mi forma de trabajar se basa en la <span style={aboutStyles.strong}>cercanía</span>,
            la <span style={aboutStyles.strong}>transparencia</span> y el
            <span style={aboutStyles.strong}> acompañamiento real</span>. Las personas merecen
            entender lo que están contratando, resolver sus dudas con confianza
            y sentirse respaldadas durante todo el proceso — no solo al momento
            de adquirir un plan.
          </p>

          <p style={aboutStyles.p}>
            Más allá de una asesoría financiera, busco ofrecer orientación humana
            y honesta, enfocada en las necesidades reales de cada persona, familia
            o proyecto de vida.
          </p>

          <div style={aboutStyles.values}>
            <div style={aboutStyles.valueCol}>
              <div style={aboutStyles.valueLabel}>Cercanía</div>
              <div style={aboutStyles.valueDesc}>Trato directo, sin intermediarios.</div>
            </div>
            <div style={aboutStyles.valueCol}>
              <div style={aboutStyles.valueLabel}>Transparencia</div>
              <div style={aboutStyles.valueDesc}>Toda la información sobre la mesa.</div>
            </div>
            <div style={aboutStyles.valueCol}>
              <div style={aboutStyles.valueLabel}>Acompañamiento</div>
              <div style={aboutStyles.valueDesc}>Antes, durante y después del plan.</div>
            </div>
          </div>

          <div style={aboutStyles.background}>
            <div style={aboutStyles.backgroundKicker}>Trayectoria</div>
            <p style={aboutStyles.backgroundText}>
              Además de mi trayectoria en el sector financiero, cuento con formación
              profesional en música y experiencia en docencia artística — disciplinas
              que fortalecieron mi sensibilidad, mi disciplina, y mi capacidad de
              escuchar y conectar con las personas de manera genuina.
            </p>
          </div>

          <div style={aboutStyles.close}>
            "Mi objetivo es ayudar a más personas a construir estabilidad,
            protección y tranquilidad, con estrategias pensadas a largo plazo."
            <span style={aboutStyles.closeName}>— Visión Financiera Mx</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { About });
