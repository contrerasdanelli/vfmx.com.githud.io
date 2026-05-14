// Footer.jsx — editorial footer
const footerStyles = {
  wrap: { background: 'var(--bone)', borderTop: '1px solid var(--ink-12)', padding: '64px 0 32px' },
  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 },
  brand: { display: 'flex', flexDirection: 'column', gap: 16 },
  brandRow: { display: 'flex', alignItems: 'center', gap: 12 },
  brandText: { fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500, color: 'var(--ink)' },
  blurb: { fontSize: 14, lineHeight: 1.6, color: 'var(--ink-60)', maxWidth: 320 },
  colHead: {
    fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 600, marginBottom: 16,
  },
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 },
  item: { fontSize: 14, color: 'var(--ink-80)', cursor: 'pointer' },
  contact: { display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--ink-80)', textDecoration: 'none' },
  bottom: {
    paddingTop: 24, borderTop: '1px solid var(--ink-12)',
    display: 'flex', justifyContent: 'space-between',
    fontSize: 12, color: 'var(--ink-60)', letterSpacing: '0.04em',
  },
};

const Footer = () => (
  <footer style={footerStyles.wrap}>
    <div className="container">
      <div style={footerStyles.grid}>
        <div style={footerStyles.brand}>
          <div style={footerStyles.brandRow}>
            <img src="../../assets/logo.svg" alt="" width="32" height="32"/>
            <div style={footerStyles.brandText}>Visión Financiera Mx</div>
          </div>
          <p style={footerStyles.blurb}>
            Asesoría intermediaria de seguros. Vida, gastos médicos, retiro,
            inversión patrimonial, Modalidad 40 y orientación AFORE.
          </p>
        </div>
        <div>
          <div style={footerStyles.colHead}>Servicios</div>
          <ul style={footerStyles.list}>
            <li style={footerStyles.item}>Seguro de Vida</li>
            <li style={footerStyles.item}>Gastos Médicos Mayores</li>
            <li style={footerStyles.item}>Plan de Retiro</li>
            <li style={footerStyles.item}>Inversión Patrimonial</li>
            <li style={footerStyles.item}>Modalidad 40</li>
            <li style={footerStyles.item}>AFORE</li>
          </ul>
        </div>
        <div>
          <div style={footerStyles.colHead}>Compañía</div>
          <ul style={footerStyles.list}>
            <li style={footerStyles.item}>Sobre mí</li>
            <li style={footerStyles.item}>Los 7 pilares</li>
            <li style={footerStyles.item}>Agenda</li>
            <li style={footerStyles.item}>Aviso de privacidad</li>
          </ul>
        </div>
        <div>
          <div style={footerStyles.colHead}>Contacto</div>
          <ul style={footerStyles.list}>
            <li><a style={footerStyles.contact} href="https://wa.me/message/ML5T346NKUAMP1" target="_blank" rel="noopener"><WhatsAppGlyph size={16} fill="#3A4A2E"/>+52 614 163 6381</a></li>
            <li><a style={footerStyles.contact} href="mailto:contreras@visionfinancieramx.com"><Icon name="mail" size={16}/>contreras@visionfinancieramx.com</a></li>
            <li style={footerStyles.contact}><Icon name="pin" size={16}/>México</li>
          </ul>
        </div>
      </div>
      <div style={footerStyles.bottom}>
        <div>© 2026 Visión Financiera Mx · Todos los derechos reservados.</div>
        <div>Hecho con criterio.</div>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Footer });
