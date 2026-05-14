// WhatsAppFAB.jsx — floating action button bottom-right, persistent
const WA_LINK = "https://wa.me/message/ML5T346NKUAMP1";
const WA_DISPLAY = "+52 614 163 6381";

const fabStyles = {
  wrap: { position: 'fixed', right: 24, bottom: 24, zIndex: 100, display: 'flex', alignItems: 'center', gap: 12 },
  bubble: {
    background: 'var(--ink)', color: 'var(--bone)',
    padding: '12px 16px', fontSize: 13, fontWeight: 500,
    letterSpacing: '0.02em', position: 'relative',
    whiteSpace: 'nowrap',
  },
  bubbleArrow: {
    position: 'absolute', right: -6, top: '50%',
    width: 10, height: 10, background: 'var(--ink)',
    transform: 'translateY(-50%) rotate(45deg)',
  },
  fab: {
    width: 60, height: 60, borderRadius: 999, background: '#25D366',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 12px 32px -16px rgba(14,15,12,0.28)',
    cursor: 'pointer', border: 0, transition: 'transform 180ms var(--ease-soft)',
  },
};

const WhatsAppFAB = () => {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setShow(true), 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={fabStyles.wrap}>
      {show && (
        <div style={fabStyles.bubble}>
          Escríbeme por WhatsApp
          <span style={fabStyles.bubbleArrow}></span>
        </div>
      )}
      <button style={fabStyles.fab}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        onClick={() => window.open(WA_LINK, '_blank', 'noopener')}>
        <WhatsAppGlyph size={30}/>
      </button>
    </div>
  );
};

Object.assign(window, { WhatsAppFAB });
