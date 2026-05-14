// Header.jsx — sticky editorial header
const headerStyles = {
  bar: {
    position: 'sticky', top: 0, zIndex: 50,
    background: 'rgba(246,242,234,0.85)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--ink-12)',
  },
  inner: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '18px 0',
  },
  brand: { display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'var(--ink)' },
  brandText: {
    fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500,
    letterSpacing: '0.005em', color: 'var(--ink)',
  },
  brandSmall: {
    fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase',
    color: 'var(--ink-60)', marginTop: -2,
  },
  nav: { display: 'flex', gap: 32 },
  link: {
    fontSize: 13, fontWeight: 500, letterSpacing: '0.08em',
    textTransform: 'uppercase', color: 'var(--ink-80)',
    cursor: 'pointer', textDecoration: 'none',
    transition: 'color 180ms var(--ease-soft)',
  },
};

const Header = ({ onNav, onBook }) => {
  const items = [
    ['Servicios', 'services'],
    ['Pilares', 'pillars'],
    ['Sobre mí', 'about'],
    ['Historia', 'historia'],
    ['Agenda', 'booking'],
  ];
  return (
    <header style={headerStyles.bar}>
      <div className="container" style={headerStyles.inner}>
        <a href="#top" style={headerStyles.brand} onClick={(e) => { e.preventDefault(); onNav && onNav('top'); }}>
          <img src="../../assets/logo.svg" alt="" width="36" height="36"/>
          <div style={headerStyles.brandText}>Visión Financiera</div>
        </a>
        <nav style={headerStyles.nav}>
          {items.map(([label, id]) => (
            <a key={id} style={headerStyles.link}
               onMouseEnter={(e)=>e.currentTarget.style.color='var(--ink)'}
               onMouseLeave={(e)=>e.currentTarget.style.color='var(--ink-80)'}
               onClick={(e) => { e.preventDefault(); onNav && onNav(id); }}
               href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <button className="btn btn-primary" onClick={onBook}>
          Agenda una conversación
        </button>
      </div>
    </header>
  );
};

Object.assign(window, { Header });
