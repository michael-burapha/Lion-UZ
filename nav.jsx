/* ===== Nav + Footer ===== */

function NavBar({ active = 'home', lang = 'EN', setLang, bpm = 160 }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="index.html" style={{textDecoration:'none', color:'inherit'}}><Logo/></a>
        <div className="nav-links">
          <a className={`nav-link ${active==='home'?'active':''}`} href="index.html">Home</a>
          <a className={`nav-link ${active==='services'?'active':''}`} href="services.html">Services</a>
          <a className={`nav-link ${active==='work'?'active':''}`} href="work.html">Work</a>
          <a className={`nav-link`} href="#manifesto">Manifesto</a>
          <a className={`nav-link`} href="#contact">Contact</a>
        </div>
        <div style={{display:'flex', alignItems:'center', gap: 10}}>
          <Chiptune compact={true} bpm={bpm}/>
      <div className="lang-switch">
            {['EN','RU','UZ'].map(L => (
              <button key={L} className={lang===L?'active':''} onClick={()=>setLang && setLang(L)}>{L}</button>
            ))}
          </div>
          <Btn variant="primary" href="#contact">Start a Project</Btn>
        </div>
      </div>
    </nav>
  );
}

function Ticker({ speed = 40 }) {
  const items = [
    '★ NOW BOOKING Q3 2026 ★',
    'BASED IN TASHKENT · SERVING EUROPE & CENTRAL ASIA',
    '☎ +998 71 000-LION',
    'SEO / LARAVEL / SHOPIFY / ANALYTICS',
    '⌘ 48 CAMPAIGNS SHIPPED THIS YEAR',
    'EMAIL: roar@liondigital.uz',
  ];
  const line = items.join('   ■   ') + '   ■   ';
  return (
    <div className="marquee">
      <span className="marquee-track" style={{animationDuration: `${speed}s`}}>{line}{line}{line}</span>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row" style={{alignItems:'flex-start', flexWrap:'wrap', gap: 48}}>
          <div style={{flex: '1 1 260px'}}>
            <Logo size={56}/>
            <p style={{marginTop: 20, fontSize: 20, lineHeight: 1.4, maxWidth: 320}}>
              A small, sharp digital studio operating out of Tashkent. We make websites that rank, convert, and don't embarrass you.
            </p>
            <div style={{marginTop: 20, display:'flex', gap: 8}}>
              <span className="tag tag-accent">liondigital.uz</span>
              <span className="tag" style={{background:'transparent', color:'var(--paper)', borderColor:'var(--paper)'}}>EST. 2021</span>
            </div>
          </div>

          <div style={{flex: '1 1 180px'}}>
            <h4 className="small" style={{color:'var(--yellow)', marginBottom: 14}}>/SERVICES</h4>
            <ul style={{listStyle:'none', fontSize: 20, lineHeight: 1.8}}>
              <li><a href="services.html">SEO & Search</a></li>
              <li><a href="services.html">Web Development</a></li>
              <li><a href="services.html">Laravel Builds</a></li>
              <li><a href="services.html">Analytics Setup</a></li>
              <li><a href="services.html">Migrations</a></li>
            </ul>
          </div>

          <div style={{flex: '1 1 180px'}}>
            <h4 className="small" style={{color:'var(--yellow)', marginBottom: 14}}>/COMPANY</h4>
            <ul style={{listStyle:'none', fontSize: 20, lineHeight: 1.8}}>
              <li><a href="work.html">Case Studies</a></li>
              <li><a href="#manifesto">Manifesto</a></li>
              <li><a href="#">Changelog</a></li>
              <li><a href="#">The Den (Blog)</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div style={{flex: '1 1 240px'}}>
            <h4 className="small" style={{color:'var(--yellow)', marginBottom: 14}}>/CONTACT</h4>
            <ul style={{listStyle:'none', fontSize: 20, lineHeight: 1.8}}>
              <li>roar@liondigital.uz</li>
              <li>+998 71 000-LION</li>
              <li>Amir Temur Ave 108<br/>Tashkent 100000, UZ</li>
            </ul>
            <div style={{marginTop: 20, display:'flex', gap: 6}}>
              <a href="#" className="tag tag-yellow">TG</a>
              <a href="#" className="tag tag-yellow">IG</a>
              <a href="#" className="tag tag-yellow">LN</a>
              <a href="#" className="tag tag-yellow">GH</a>
            </div>
          </div>
        </div>

        <hr className="pixel-divider" style={{marginTop: 48, opacity: 0.3}}/>

        <div className="row" style={{justifyContent:'space-between', flexWrap:'wrap', gap: 16}}>
          <div className="tiny" style={{opacity: 0.7}}>
            © 2026 LION DIGITAL LLC · ALL PIXELS RESERVED · BUILT IN LARAVEL ON liondigital.uz
          </div>
          <div className="tiny" style={{opacity: 0.7}}>
            SYSTEM READY · UPTIME 99.98% · v4.2.1
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { NavBar, Ticker, Footer });
