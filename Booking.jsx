// Booking.jsx — Google Calendar Appointment Schedule embed + WhatsApp confirmation
// ─────────────────────────────────────────────────────────────────────────────
// 👇 PEGAR AQUÍ LA URL DE TU GOOGLE APPOINTMENT SCHEDULE 👇
// Cómo conseguirla:
//   1. Abre Google Calendar con tu cuenta contreras@visionfinancieramx.com
//   2. Crea un evento → tipo "Cita" (Appointment Schedule)
//   3. Configura duración (30 min), días/horarios disponibles
//   4. Click en "Compartir" → "Página de reservas"
//   5. Copia la URL (empieza con https://calendar.app.google/...)
const CALENDAR_EMBED_URL = ""; // ej: "https://calendar.app.google/xxxxxxxxxx"
const WHATSAPP_URL = "https://wa.me/message/ML5T346NKUAMP1";
// ─────────────────────────────────────────────────────────────────────────────

const bookingStyles = {
  wrap: { background: 'var(--ink)', color: 'var(--bone)' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 64, alignItems: 'start' },
  kicker: {
    fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'rgba(246,242,234,0.55)', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24,
  },
  rule: { width: 32, height: 1, background: 'var(--gold)' },
  h2: {
    fontFamily: 'var(--font-display)', fontWeight: 500,
    fontSize: 56, lineHeight: 1.05, letterSpacing: '-0.02em',
    color: 'var(--bone)', margin: '0 0 24px',
  },
  blurb: {
    fontSize: 17, lineHeight: 1.65,
    color: 'rgba(246,242,234,0.75)', marginBottom: 24, maxWidth: 440,
  },
  providerNote: {
    display: 'flex', alignItems: 'flex-start', gap: 10,
    padding: '14px 16px', marginBottom: 32, maxWidth: 440,
    background: 'rgba(184,146,74,0.10)', borderLeft: '2px solid var(--gold)',
    fontSize: 13, lineHeight: 1.55, color: 'rgba(246,242,234,0.85)',
  },
  steps: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 18 },
  step: {
    display: 'grid', gridTemplateColumns: '36px 1fr', gap: 18, alignItems: 'baseline',
    paddingBottom: 18, borderBottom: '1px solid rgba(246,242,234,0.12)',
  },
  stepNum: {
    fontFamily: 'var(--font-display)', fontStyle: 'italic',
    fontSize: 18, color: 'var(--gold)',
  },
  stepText: { fontSize: 15, lineHeight: 1.55, color: 'rgba(246,242,234,0.85)' },

  // Embed card
  embedWrap: {
    background: 'var(--bone)', position: 'relative',
    minHeight: 640, display: 'flex', flexDirection: 'column',
  },
  embedHead: {
    padding: '18px 22px', borderBottom: '1px solid var(--ink-12)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  embedHeadLeft: {
    display: 'flex', alignItems: 'center', gap: 10,
    fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase',
    color: 'var(--ink-60)', fontWeight: 600,
  },
  embedHeadRight: {
    display: 'flex', alignItems: 'center', gap: 8,
    fontSize: 12, color: 'var(--ink-60)',
  },
  liveDot: {
    width: 8, height: 8, borderRadius: 999,
    background: 'var(--olive)', boxShadow: '0 0 0 3px rgba(58,74,46,0.18)',
  },
  iframe: {
    width: '100%', flex: 1, border: 0, minHeight: 600,
    background: 'var(--bone)',
  },

  // Placeholder card (when no URL is set yet)
  placeholder: {
    flex: 1, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '64px 32px', textAlign: 'center', gap: 18,
    color: 'var(--ink)',
  },
  phIcon: { color: 'var(--olive)', marginBottom: 4 },
  phTitle: {
    fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 500,
    color: 'var(--ink)', margin: 0, lineHeight: 1.2,
  },
  phBody: { fontSize: 14, color: 'var(--ink-60)', lineHeight: 1.6, maxWidth: 380, margin: 0 },
  phHint: {
    fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase',
    color: 'var(--gold-deep)', fontWeight: 600, marginTop: 12,
  },
  phFallback: {
    marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 320,
  },
  phBtnPrimary: {
    padding: '14px 18px', background: 'var(--olive)', color: 'var(--bone)',
    border: 0, fontFamily: 'var(--font-body)', fontWeight: 600,
    fontSize: 13, letterSpacing: '0.04em', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
  },
  phBtnGhost: {
    padding: '14px 18px', background: 'transparent', color: 'var(--ink)',
    border: '1px solid var(--ink-12)', fontFamily: 'var(--font-body)', fontWeight: 600,
    fontSize: 13, letterSpacing: '0.04em', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
  },
};

const Booking = React.forwardRef((_, ref) => {
  const hasEmbed = CALENDAR_EMBED_URL && CALENDAR_EMBED_URL.length > 0;

  return (
    <section id="booking" ref={ref} style={bookingStyles.wrap}>
      <div className="container">
        <div style={bookingStyles.grid}>
          <div>
            <div style={bookingStyles.kicker}>
              <span style={bookingStyles.rule}></span>
              05 · Agenda
            </div>
            <h2 style={bookingStyles.h2}>
              Reserva tu <em style={{color:'var(--gold)', fontWeight:400}}>conversación.</em>
            </h2>
            <p style={bookingStyles.blurb}>
              Una llamada de 30 minutos sin compromiso. Me cuentas tu situación,
              yo te cuento qué opciones existen. Si tiene sentido seguir, seguimos.
              Si no, te quedas con información útil.
            </p>
            <div style={bookingStyles.providerNote}>
              <Icon name="calendar" size={14}/>
              <span>Mi calendario está sincronizado con <b>Google Workspace</b> · <a href="mailto:contreras@visionfinancieramx.com" style={{color:'inherit', textDecoration:'underline', textDecorationColor:'var(--gold)', textUnderlineOffset:'3px'}}>contreras@visionfinancieramx.com</a></span>
            </div>
            <ol style={bookingStyles.steps}>
              <li style={bookingStyles.step}>
                <span style={bookingStyles.stepNum}>i</span>
                <span style={bookingStyles.stepText}>Eliges día y hora directamente en mi calendario de Google.</span>
              </li>
              <li style={bookingStyles.step}>
                <span style={bookingStyles.stepNum}>ii</span>
                <span style={bookingStyles.stepText}>Recibes confirmación inmediata por correo y por WhatsApp.</span>
              </li>
              <li style={{...bookingStyles.step, borderBottom: 0}}>
                <span style={bookingStyles.stepNum}>iii</span>
                <span style={bookingStyles.stepText}>El día de la cita, te marco al número que me diste.</span>
              </li>
            </ol>
          </div>

          <div style={bookingStyles.embedWrap}>
            <div style={bookingStyles.embedHead}>
              <div style={bookingStyles.embedHeadLeft}>
                <Icon name="calendar" size={16} style={{color:'var(--olive)'}}/>
                Google Calendar · Appointment
              </div>
              <div style={bookingStyles.embedHeadRight}>
                <span style={bookingStyles.liveDot}></span>
                {hasEmbed ? 'En vivo' : 'Pendiente de conexión'}
              </div>
            </div>

            {hasEmbed ? (
              <iframe
                title="Agenda con Visión Financiera Mx"
                src={CALENDAR_EMBED_URL}
                style={bookingStyles.iframe}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div style={bookingStyles.placeholder}>
                <div style={bookingStyles.phIcon}><Icon name="calendar" size={44}/></div>
                <h3 style={bookingStyles.phTitle}>Espacio para la agenda en vivo</h3>
                <p style={bookingStyles.phBody}>
                  Aquí se inserta tu <b>Página de reservas de Google Calendar</b>
                  (Appointment Schedule) cuando esté lista. Mientras tanto, puedes
                  agendar directamente por estos medios:
                </p>
                <div style={bookingStyles.phFallback}>
                  <button style={bookingStyles.phBtnPrimary}
                    onClick={() => window.open(WHATSAPP_URL, '_blank', 'noopener')}>
                    <WhatsAppGlyph size={16}/>
                    Agendar por WhatsApp
                  </button>
                  <a href="mailto:contreras@visionfinancieramx.com?subject=Solicitud%20de%20cita%20%E2%80%94%20Visi%C3%B3n%20Financiera%20Mx&body=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20conversaci%C3%B3n.%20Mi%20nombre%20es..."
                     style={{...bookingStyles.phBtnGhost, textDecoration:'none'}}>
                    <Icon name="mail" size={14}/>
                    Solicitar por correo
                  </a>
                </div>
                <div style={bookingStyles.phHint}>Próximamente · Reserva directa 24/7</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});

Object.assign(window, { Booking });
