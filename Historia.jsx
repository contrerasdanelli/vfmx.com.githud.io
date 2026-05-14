// Historia.jsx — biographical narrative section
const historiaStyles = {
  wrap: { background: 'var(--paper)', borderTop: '1px solid var(--ink-12)' },
  grid: { display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 80, alignItems: 'start' },

  // Left rail — sticky kicker + display headline
  rail: { position: 'sticky', top: 100 },
  kicker: {
    fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24,
  },
  rule: { width: 32, height: 1, background: 'var(--gold)' },
  h2: {
    fontFamily: 'var(--font-display)', fontWeight: 500,
    fontSize: 56, lineHeight: 1.05, letterSpacing: '-0.02em',
    color: 'var(--ink)', margin: '0 0 28px',
  },
  drop: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 16, color: 'var(--gold-deep)', letterSpacing: '0.02em',
    fontWeight: 500,
  },
  meta: {
    marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--ink-12)',
    display: 'grid', gridTemplateColumns: '1fr', gap: 18,
  },
  metaRow: { display: 'flex', flexDirection: 'column', gap: 4 },
  metaLabel: {
    fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 600,
  },
  metaValue: { fontSize: 14, color: 'var(--ink)', fontWeight: 500 },

  // Right column — narrative
  body: { display: 'flex', flexDirection: 'column', gap: 0 },
  chapter: {
    paddingBottom: 32, marginBottom: 32,
    borderBottom: '1px solid var(--ink-12)',
  },
  chapterLast: { paddingBottom: 0, marginBottom: 0, borderBottom: 0 },
  chapNum: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 14, color: 'var(--gold)', letterSpacing: '0.04em',
    marginBottom: 10, display: 'block',
  },
  p: { fontSize: 17, lineHeight: 1.75, color: 'var(--ink-80)', margin: 0 },
  pFirst: {
    fontSize: 17, lineHeight: 1.75, color: 'var(--ink-80)', margin: 0,
  },
  // Drop-cap on first paragraph
  pFirstSpan: {
    fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 0.85,
    color: 'var(--olive)', float: 'left', marginRight: 10, marginTop: 4,
    fontWeight: 500,
  },

  pullquote: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 26, lineHeight: 1.4, color: 'var(--ink)',
    margin: '8px 0 0', paddingLeft: 24, borderLeft: '2px solid var(--gold)',
    fontWeight: 500, textWrap: 'balance',
  },

  closing: {
    marginTop: 48, paddingTop: 24,
    borderTop: '1px solid var(--ink-12)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  signature: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 22, color: 'var(--ink)', fontWeight: 500,
  },
  signatureSub: {
    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 600, marginTop: 2,
  },
};

const Historia = () => (
  <section id="historia" style={historiaStyles.wrap}>
    <div className="container" style={{paddingTop: 'var(--s-7)', paddingBottom: 'var(--s-7)'}}>
      <div style={historiaStyles.grid}>

        <aside style={historiaStyles.rail}>
          <div style={historiaStyles.kicker}>
            <span style={historiaStyles.rule}></span>
            04 · Mi historia
          </div>
          <h2 style={historiaStyles.h2}>
            De dónde <em style={{color:'var(--olive)', fontWeight:400}}>venimos.</em>
          </h2>
          <p style={historiaStyles.drop}>
            La razón detrás de Visión Financiera Mx.
          </p>

          <div style={historiaStyles.meta}>
            <div style={historiaStyles.metaRow}>
              <span style={historiaStyles.metaLabel}>Origen</span>
              <span style={historiaStyles.metaValue}>Heredé esta vocación de mi madre</span>
            </div>
            <div style={historiaStyles.metaRow}>
              <span style={historiaStyles.metaLabel}>Enfoque</span>
              <span style={historiaStyles.metaValue}>Humano · Cercano · Transparente</span>
            </div>
            <div style={historiaStyles.metaRow}>
              <span style={historiaStyles.metaLabel}>Misión</span>
              <span style={historiaStyles.metaValue}>Educación financiera con impacto familiar</span>
            </div>
          </div>
        </aside>

        <div style={historiaStyles.body}>

          <div style={historiaStyles.chapter}>
            <span style={historiaStyles.chapNum}>i. El origen</span>
            <p style={historiaStyles.pFirst}>
              <span style={historiaStyles.pFirstSpan}>M</span>
              i acercamiento al mundo financiero comenzó desde muy joven gracias
              a mi mamá, quien cuenta con una larga trayectoria como asesora en el
              sector de AFORE. A través de ella pude conocer de cerca las inquietudes,
              dudas y necesidades que viven muchas personas respecto a su retiro,
              su protección financiera y su futuro.
            </p>
          </div>

          <div style={historiaStyles.chapter}>
            <span style={historiaStyles.chapNum}>ii. Lo que aprendí</span>
            <p style={historiaStyles.p}>
              Con el tiempo entendí que gran parte de las familias no carecen de
              interés por su estabilidad financiera, sino de información clara,
              orientación confiable y herramientas que realmente les ayuden a
              construir un retiro digno y un patrimonio más sólido.
            </p>
          </div>

          <div style={historiaStyles.chapter}>
            <span style={historiaStyles.chapNum}>iii. La vocación</span>
            <p style={historiaStyles.p}>
              Esa experiencia despertó en mí el deseo de dedicarme a esta profesión
              desde un enfoque más humano, cercano y transparente. Descubrí que
              compartir educación y orientación financiera puede generar un impacto
              real — no solo en una persona, sino también en sus hijos, sus familias
              y las decisiones que marcarán su futuro.
            </p>
          </div>

          <div style={historiaStyles.chapter}>
            <span style={historiaStyles.chapNum}>iv. El proyecto</span>
            <p style={historiaStyles.p}>
              Este proyecto nace con la intención de acompañar a las personas en
              decisiones importantes de vida: proteger a quienes aman, prepararse
              para el retiro, cuidar su salud y construir estabilidad a largo plazo
              con estrategias claras y bien fundamentadas.
            </p>
          </div>

          <div style={{...historiaStyles.chapter, ...historiaStyles.chapterLast}}>
            <span style={historiaStyles.chapNum}>v. La visión</span>
            <p style={historiaStyles.pullquote}>
              Crear confianza, claridad y acompañamiento real en un tema que muchas
              veces puede parecer complejo o lejano, pero que termina impactando
              profundamente la vida de cada familia.
            </p>
          </div>

          <div style={historiaStyles.closing}>
            <div>
              <div style={historiaStyles.signature}>— Visión Financiera Mx</div>
              <div style={historiaStyles.signatureSub}>Ciudad de México</div>
            </div>
            <img src="../../assets/logo.svg" alt="" width="44" height="44" style={{opacity:0.7}}/>
          </div>

        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { Historia });
