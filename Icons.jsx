// Icons.jsx — Lucide-style inline SVG icons. 1.5px stroke, currentColor.
const Icon = ({ name, size = 18, ...rest }) => {
  const paths = {
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    'heart-pulse': <><path d="M3 12h4l2-7 4 14 2-7h6"/></>,
    landmark: <><path d="M3 22h18"/><path d="M6 18V11M10 18V11M14 18V11M18 18V11"/><path d="M2 11l10-7 10 7"/></>,
    trending: <><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></>,
    file: <><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M9 15c2-2 4-2 6 0"/></>,
    piggy: <><path d="M19 10v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6"/><path d="M3 8l9-6 9 6"/><circle cx="12" cy="13" r="1.5"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="0"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="0"/><polyline points="2 6 12 13 22 6"/></>,
    pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    arrow: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    chevronL: <><polyline points="15 18 9 12 15 6"/></>,
    chevronR: <><polyline points="9 18 15 12 9 6"/></>,
    menu: <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  };
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
};

// WhatsApp glyph — kept as separate non-themed icon
const WhatsAppGlyph = ({ size = 22, fill = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill={fill}>
    <path d="M27.18 4.74A15.86 15.86 0 0 0 16.04.06 16 16 0 0 0 2.2 23.9L.1 31.94l8.24-2.16a15.94 15.94 0 0 0 7.64 1.94h.01A16 16 0 0 0 27.18 4.74Zm-11.13 24.6h-.01a13.24 13.24 0 0 1-6.74-1.85l-.49-.29-4.89 1.28 1.31-4.76-.32-.5a13.27 13.27 0 1 1 11.14 6.12Zm7.27-9.93c-.4-.2-2.36-1.17-2.73-1.3-.36-.13-.62-.2-.88.2s-1.01 1.3-1.24 1.56c-.23.27-.46.3-.85.1-.4-.2-1.68-.62-3.2-1.97-1.18-1.05-1.98-2.34-2.21-2.74-.23-.4-.02-.61.17-.81.18-.18.4-.46.6-.7.2-.23.27-.4.4-.66.13-.27.07-.5-.03-.7-.1-.2-.88-2.13-1.21-2.92-.32-.77-.65-.66-.88-.67l-.75-.02c-.27 0-.7.1-1.06.5s-1.4 1.37-1.4 3.34c0 1.97 1.44 3.88 1.64 4.14.2.27 2.83 4.31 6.85 6.04.96.41 1.7.66 2.28.84.96.3 1.83.26 2.52.16.77-.11 2.36-.96 2.7-1.9.33-.93.33-1.72.23-1.9-.1-.18-.36-.27-.76-.47Z"/>
  </svg>
);

Object.assign(window, { Icon, WhatsAppGlyph });
