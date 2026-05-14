// App.jsx — composes the marketing site
const App = () => {
  const bookingRef = React.useRef(null);

  const onNav = (id) => {
    if (id === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const onBook = () => onNav('booking');

  return (
    <>
      <Header onNav={onNav} onBook={onBook}/>
      <Hero onBook={onBook}/>
      <Services/>
      <Pillars/>
      <About/>
      <Historia/>
      <Booking ref={bookingRef}/>
      <Footer/>
      <WhatsAppFAB/>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
