/* ===== Homepage ===== */

function Hero() {
  const [typed, setTyped] = React.useState('');
  const full = 'We build websites that hunt.';
  React.useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 45);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{padding: '48px 0 24px', position: 'relative'}}>
      <div className="container">
        <div style={{position: 'relative'}}>
          <Sparkle x="-12px" y="10px" delay={0}/>
          <Sparkle x="60%" y="-10px" delay={0.7} size={16}/>
          <Sparkle x="92%" y="140px" delay={1.2}/>

          <div style={{display:'flex', gap: 8, marginBottom: 16}}>
            <Tag variant="ink">★ DIGITAL MARKETING STUDIO</Tag>
            <Tag variant="yellow">TASHKENT → WORLDWIDE</Tag>
            <Tag>EST. 2021</Tag>
          </div>

          <h1 style={{fontSize: 48, lineHeight: 1.15, maxWidth: 920, marginBottom: 20}}>
            <span style={{color:'var(--accent)'}}>{typed}</span><span className="cursor" style={{color:'var(--accent)'}}></span>
          </h1>

          <p className="mono" style={{fontSize: 26, maxWidth: 760, marginBottom: 28, lineHeight: 1.4}}>
            Lion Digital is a small, sharp studio in Uzbekistan shipping SEO and web builds
            for ambitious brands in the UK, Denmark and Central Asia. No retainers you can't
            leave. No dashboards you won't read. Just rankings and revenue.
          </p>

          <div style={{display:'flex', gap: 12, flexWrap: 'wrap', alignItems:'center'}}>
            <Btn variant="primary" href="#contact">
              <span>Start a Project</span>
              <Arrow/>
            </Btn>
            <Btn href="work.html">See Our Work</Btn>
            <span className="mono" style={{fontSize: 20, marginLeft: 8, opacity: 0.7}}>
              or press <kbd style={{border:'2px solid var(--ink)', padding:'2px 6px', fontSize: 14, fontFamily:'Press Start 2P'}}>?</kbd> for a tour
            </span>
          </div>
        </div>

        {/* Hero windows */}
        <div style={{marginTop: 48, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24, alignItems:'flex-start'}}>
          <Win title="C:\>LIONOS\HUNT.EXE" striped shadow>
            <div className="mono" style={{fontSize: 22, lineHeight: 1.45}}>
              <TypeLine prompt=">" text="LOADING PROJECT: acme-retail.com" cursor={false}/>
              <TypeLine prompt=">" text="SCANNING serps... 12,400 KEYWORDS INDEXED" cursor={false}/>
              <TypeLine prompt=">" text="PATCHING core_web_vitals.lcp: 4.2s → 1.1s ✓" cursor={false}/>
              <TypeLine prompt=">" text="DEPLOYING schema.org/Product to 847 PAGES ✓" cursor={false}/>
              <TypeLine prompt=">" text="MIGRATING WordPress → Laravel... DONE" cursor={false}/>
              <div style={{marginTop: 14, paddingTop: 14, borderTop: '2px dashed var(--ink)'}}>
                <TypeLine prompt=">" text="RESULT: +312% ORGANIC TRAFFIC IN 90 DAYS" cursor={true}/>
              </div>

              <div style={{marginTop: 20}}>
                <PixelBars data={[
                  {label: 'ORGANIC SESSIONS', value: 312, suffix: '%'},
                  {label: 'CONVERSIONS', value: 184, suffix: '%'},
                  {label: 'PAGESPEED', value: 98, suffix: '/100'},
                  {label: 'CLIENT HAPPINESS', value: 100, suffix: '%'},
                ]} max={320}/>
              </div>
            </div>
          </Win>

          <div className="stack-24">
            <Win title="README.TXT">
              <div className="mono" style={{fontSize: 22, lineHeight: 1.45}}>
                <div style={{fontFamily:'Press Start 2P', fontSize: 10, marginBottom: 12}}>WHAT WE DO</div>
                <ul style={{listStyle:'none'}}>
                  <li style={{display:'flex', alignItems:'center', gap: 10, padding:'6px 0', borderBottom:'2px dotted var(--ink)'}}>
                    <IconChart size={24}/>
                    <span style={{flex:1}}>SEO & Search</span>
                    <Arrow size={12}/>
                  </li>
                  <li style={{display:'flex', alignItems:'center', gap: 10, padding:'6px 0', borderBottom:'2px dotted var(--ink)'}}>
                    <IconCode size={24}/>
                    <span style={{flex:1}}>Laravel Builds</span>
                    <Arrow size={12}/>
                  </li>
                  <li style={{display:'flex', alignItems:'center', gap: 10, padding:'6px 0', borderBottom:'2px dotted var(--ink)'}}>
                    <IconGlobe size={24}/>
                    <span style={{flex:1}}>Intl. Expansion</span>
                    <Arrow size={12}/>
                  </li>
                  <li style={{display:'flex', alignItems:'center', gap: 10, padding:'6px 0'}}>
                    <IconFolder size={24}/>
                    <span style={{flex:1}}>Migrations</span>
                    <Arrow size={12}/>
                  </li>
                </ul>
              </div>
            </Win>

            <Win title="STATUS.SYS" accent>
              <div className="mono" style={{fontSize: 22, lineHeight: 1.4}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                  <span style={{fontFamily:'Press Start 2P', fontSize: 9}}>BOOKING</span>
                  <span style={{fontFamily:'Press Start 2P', fontSize: 9, color:'var(--green)'}}>● OPEN</span>
                </div>
                <div style={{fontSize: 24, marginTop: 4, fontFamily:'Press Start 2P', color:'var(--accent)'}}>Q3 2026</div>
                <div style={{fontSize: 18, marginTop: 6}}>3 slots remaining. Discovery calls: 30 min, free, no pitch.</div>
              </div>
            </Win>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoWall() {
  const logos = [
    {name: 'ACME RETAIL', sub: 'E-COMMERCE · UK'},
    {name: 'KØBENHAVN CO', sub: 'AGENCY · DK'},
    {name: 'SAMARKAND SILK', sub: 'EXPORT · UZ'},
    {name: 'NORTHBANK FM', sub: 'MEDIA · UK'},
    {name: 'TRIO TECH', sub: 'SAAS · DK'},
    {name: 'CARAVAN CO.', sub: 'LOGISTICS · KZ'},
  ];
  return (
    <section style={{padding: '16px 0 40px'}}>
      <div className="container">
        <div className="tiny" style={{marginBottom: 16, textAlign:'center', opacity: 0.7}}>
          TRUSTED BY BRANDS ACROSS EUROPE & CENTRAL ASIA
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap: 0, border:'3px solid var(--ink)'}}>
          {logos.map((l, i) => (
            <div key={i} style={{
              padding: '20px 12px',
              borderRight: i < logos.length-1 ? '3px solid var(--ink)' : 'none',
              background: i % 2 === 0 ? 'var(--paper)' : 'var(--cream)',
              textAlign: 'center'
            }}>
              <div style={{fontFamily:'Press Start 2P', fontSize: 10, marginBottom: 8, lineHeight: 1.4}}>{l.name}</div>
              <div className="tiny" style={{opacity: 0.6}}>{l.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesGrid({ showArt }) {
  const services = [
    {
      num: '01',
      icon: <IconChart size={36}/>,
      title: 'SEO & Search',
      tagline: 'Get found. Stay found.',
      bullets: ['Technical audits', 'Content strategy', 'Schema & Core Web Vitals', 'Link acquisition'],
      color: 'var(--accent)',
    },
    {
      num: '02',
      icon: <IconCode size={36}/>,
      title: 'Web Development',
      tagline: 'Websites that scale.',
      bullets: ['Laravel + Livewire', 'Custom CMS builds', 'Shopify Plus', 'Headless + Nuxt'],
      color: 'var(--yellow)',
    },
    {
      num: '03',
      icon: <IconGlobe size={36}/>,
      title: 'Intl. Expansion',
      tagline: 'UK, DK, Central Asia.',
      bullets: ['Multi-language (EN/RU/UZ/DA)', 'hreflang done right', 'Local search', 'Currency & payments'],
      color: 'var(--green)',
    },
    {
      num: '04',
      icon: <IconFolder size={36}/>,
      title: 'Migrations',
      tagline: 'Leave WordPress. No drama.',
      bullets: ['WP → Laravel', 'Wix → custom', 'URL mapping & redirects', 'Zero ranking loss'],
      color: 'var(--ink)',
    },
  ];
  return (
    <section style={{padding: '64px 0'}}>
      <div className="container">
        <SectionTitle num="01" title="WHAT WE DO" subtitle="We pick a narrow set of services and do them well. No social media management. No 'AI strategy' decks. Just websites that rank and convert."/>

        <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 24}}>
          {services.map((s, i) => (
            <div key={i} className="window hover-lift" style={{background:'var(--paper)'}}>
              <div className="window-title">
                <div className="window-dots">
                  <span className="filled"/><span/><span/>
                </div>
                <span style={{flex: 1}}>/SERVICES/{s.num}-{s.title.toUpperCase().replace(/[^A-Z]/g,'_')}</span>
                <div className="window-close"/>
              </div>
              <div className="window-body" style={{display:'flex', gap: 20}}>
                {showArt && (
                  <div style={{
                    width: 72, height: 72, border: '3px solid var(--ink)', background: s.color,
                    display:'grid', placeItems:'center', flexShrink: 0
                  }}>
                    {s.icon}
                  </div>
                )}
                <div style={{flex: 1}}>
                  <div style={{fontFamily:'Press Start 2P', fontSize: 11, marginBottom: 4, lineHeight: 1.5}}>{s.title}</div>
                  <div className="mono" style={{fontSize: 22, color:'var(--accent-deep)', marginBottom: 12}}>{s.tagline}</div>
                  <ul style={{listStyle:'none', fontSize: 20, lineHeight: 1.5}}>
                    {s.bullets.map((b, j) => (
                      <li key={j} style={{display:'flex', gap: 8, alignItems:'baseline'}}>
                        <span style={{color:'var(--accent)'}}>▸</span>{b}
                      </li>
                    ))}
                  </ul>
                  <div style={{marginTop: 16}}>
                    <a href="services.html" className="tiny" style={{color:'var(--ink)', textDecoration:'underline'}}>
                      READ MORE →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    {value: '48', label: 'CAMPAIGNS SHIPPED'},
    {value: '9', label: 'COUNTRIES SERVED'},
    {value: '312%', label: 'AVG TRAFFIC LIFT'},
    {value: '1.1s', label: 'MEDIAN LCP'},
    {value: '0', label: 'CLIENTS LOST TO BOREDOM'},
  ];
  return (
    <section style={{background:'var(--ink)', color:'var(--paper)', padding: '40px 0', borderTop:'3px solid var(--ink)', borderBottom:'3px solid var(--ink)'}}>
      <div className="container">
        <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 0}}>
          {stats.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center',
              padding: '8px 12px',
              borderRight: i < stats.length - 1 ? '2px dashed rgba(244,238,220,0.3)' : 'none',
            }}>
              <div style={{fontFamily:'Press Start 2P', fontSize: 26, color:'var(--yellow)', marginBottom: 8}}>{s.value}</div>
              <div className="tiny" style={{opacity: 0.8}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      num: '01',
      title: 'Discovery',
      time: '1 WEEK',
      desc: 'We look at your site, your rankings, your competitors, and the hole in your traffic. You get a written audit — a real one, not 40 pages of Lighthouse screenshots.',
    },
    {
      num: '02',
      title: 'Roadmap',
      time: '1 WEEK',
      desc: 'We agree on 3–5 things to fix first. Price and timeline fixed. No hourly billing games. You sign a one-page SOW.',
    },
    {
      num: '03',
      title: 'Ship',
      time: '4–12 WEEKS',
      desc: 'We build in public — a shared Linear board, weekly demos on Loom, production branches you can see. Your dev team is welcome.',
    },
    {
      num: '04',
      title: 'Hand-off',
      time: 'FOREVER',
      desc: 'Docs, Loom walkthroughs, 30-day warranty. Keep us on a retainer or don\'t — it\'s genuinely fine either way.',
    },
  ];
  return (
    <section style={{padding: '80px 0'}}>
      <div className="container">
        <SectionTitle num="02" title="HOW WE WORK" subtitle="Four stages. Fixed scope. No surprises on the invoice."/>

        <div className="window shadow-lg">
          <div className="window-title striped">
            <span className="title-text">C:\>LION\PROCESS.BAT</span>
          </div>
          <div className="window-body" style={{padding: 0}}>
            {steps.map((s, i) => (
              <div key={i} style={{
                display:'grid',
                gridTemplateColumns: '100px 1fr 160px',
                gap: 24,
                padding: '28px 24px',
                borderBottom: i < steps.length - 1 ? '3px solid var(--ink)' : 'none',
                alignItems: 'flex-start',
                background: i % 2 === 0 ? 'var(--paper)' : 'var(--cream)'
              }}>
                <div style={{fontFamily:'Press Start 2P', fontSize: 28, color: 'var(--accent)'}}>{s.num}</div>
                <div>
                  <div style={{fontFamily:'Press Start 2P', fontSize: 13, marginBottom: 8}}>{s.title}</div>
                  <div className="mono" style={{fontSize: 22, lineHeight: 1.45, maxWidth: 640}}>{s.desc}</div>
                </div>
                <div style={{textAlign: 'right'}}>
                  <div className="tag tag-ink">{s.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ManifestoSection() {
  const tenets = [
    { n: '01', t: 'Fixed scope. Fixed price.', d: 'Hourly billing breeds bad behavior. We scope it, we price it, we deliver it.' },
    { n: '02', t: 'Your dev team is welcome.', d: 'We write clean Laravel, readable Blade, commented JS. Your future team will not curse us.' },
    { n: '03', t: 'Rankings over rebrands.', d: 'A prettier website that ranks worse is a failure. We check Search Console before we pick fonts.' },
    { n: '04', t: 'No dashboards nobody reads.', d: 'One monthly report. 2 pages. Written in English, not marketing.' },
    { n: '05', t: 'Local prices, global quality.', d: 'We operate out of Uzbekistan. You get London craft at Tashkent rates. Yes, really.' },
    { n: '06', t: 'You own everything.', d: 'Code, content, hosting access, analytics. We never hold a project hostage.' },
  ];
  return (
    <section id="manifesto" style={{padding: '80px 0', background:'var(--cream-deep)', borderTop: '3px solid var(--ink)', borderBottom: '3px solid var(--ink)'}}>
      <div className="container">
        <SectionTitle num="03" title="THE MANIFESTO" subtitle="Six rules we refuse to break. If you disagree with any of them, we are probably not the right studio for you — and that's a good thing to know early."/>

        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 20}}>
          {tenets.map((t, i) => (
            <div key={i} className="pixel-box" style={{background:'var(--paper)', minHeight: 200}}>
              <div style={{display:'flex', alignItems:'baseline', gap: 10, marginBottom: 10}}>
                <span style={{fontFamily:'Press Start 2P', fontSize: 18, color:'var(--accent)'}}>{t.n}</span>
                <span style={{fontFamily:'Press Start 2P', fontSize: 10, lineHeight: 1.5}}>{t.t}</span>
              </div>
              <p className="mono" style={{fontSize: 20, lineHeight: 1.45}}>{t.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section style={{padding: '64px 0'}}>
      <div className="container">
        <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap: 32, alignItems: 'center'}}>
          <div className="pixel-box-accent" style={{padding: 32, position: 'relative'}}>
            <div style={{fontFamily:'Press Start 2P', fontSize: 48, position:'absolute', top: 8, left: 16, opacity: 0.3}}>"</div>
            <div className="mono" style={{fontSize: 22, lineHeight: 1.5, marginBottom: 20, marginTop: 20}}>
              They rebuilt our Shopify store in Laravel in six weeks. Traffic is up 3×, pagespeed is in the 90s, and their invoices are the only ones I look forward to opening.
            </div>
            <div className="mono" style={{fontSize: 22}}>
              <div style={{fontWeight: 'bold'}}>— Sofie Holm</div>
              <div style={{opacity: 0.85}}>Head of Digital, Københavnerbryg ApS</div>
            </div>
          </div>
          <div>
            <Win title="RATINGS.DAT" striped>
              <div className="stack-16">
                <div>
                  <div className="tiny" style={{marginBottom: 6}}>CLUTCH.CO</div>
                  <div style={{display:'flex', alignItems:'center', gap: 10}}>
                    <div style={{display:'flex', gap: 2}}>
                      {[...Array(5)].map((_,i)=><IconStar key={i} size={20}/>)}
                    </div>
                    <span style={{fontFamily:'Press Start 2P', fontSize: 15}}>4.9</span>
                  </div>
                </div>
                <div>
                  <div className="tiny" style={{marginBottom: 6}}>GOOGLE REVIEWS</div>
                  <div style={{display:'flex', alignItems:'center', gap: 10}}>
                    <div style={{display:'flex', gap: 2}}>
                      {[...Array(5)].map((_,i)=><IconStar key={i} size={20}/>)}
                    </div>
                    <span style={{fontFamily:'Press Start 2P', fontSize: 15}}>5.0</span>
                  </div>
                </div>
                <div>
                  <div className="tiny" style={{marginBottom: 6}}>CLIENT RETENTION</div>
                  <div className="bar-row">
                    <div className="bar-track">
                      <div className="bar-fill" style={{width: '94%'}}/>
                    </div>
                    <div style={{fontSize: 15, fontFamily:'Press Start 2P'}}>94%</div>
                  </div>
                </div>
              </div>
            </Win>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingPeek() {
  return (
    <section style={{padding: '64px 0'}}>
      <div className="container">
        <SectionTitle num="04" title="HOW MUCH" subtitle="Rough bands. Real numbers. No 'contact sales to see pricing' theatre."/>

        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 20}}>
          {[
            {tier:'SPRINT', price:'£2,400', duration:'2 weeks', desc:'One focused fix: Core Web Vitals, a landing page, schema rollout, or a technical SEO audit.'},
            {tier:'BUILD', price:'£8–24k', duration:'6–12 weeks', desc:'A full website rebuild in Laravel. CMS, multi-language, migration, analytics, the lot.', featured: true},
            {tier:'PARTNER', price:'£2.4k/mo', duration:'rolling', desc:'Monthly retainer. SEO, content, dev support, a monthly 2-page report. Cancel with 30 days.'},
          ].map((p, i) => (
            <div key={i} className="window hover-lift" style={p.featured ? {background:'var(--accent)', color:'var(--paper)'} : {}}>
              <div className="window-title" style={p.featured ? {background:'var(--paper)', color:'var(--ink)'} : {}}>
                <div className="window-dots">
                  <span className="filled"/><span/><span/>
                </div>
                <span style={{flex: 1}}>TIER.{p.tier}</span>
              </div>
              <div className="window-body" style={p.featured ? {background:'var(--accent)'} : {}}>
                <div style={{fontFamily:'Press Start 2P', fontSize: 11, marginBottom: 4, lineHeight: 1.5}}>{p.tier}</div>
                <div style={{fontFamily:'Press Start 2P', fontSize: 24, marginBottom: 4}}>{p.price}</div>
                <div className="tiny" style={{marginBottom: 16, opacity: 0.8}}>{p.duration}</div>
                <p className="mono" style={{fontSize: 20, lineHeight: 1.45, minHeight: 90}}>{p.desc}</p>
                <div style={{marginTop: 20}}>
                  <Btn variant={p.featured ? 'yellow' : 'primary'} href="#contact">Get a quote →</Btn>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [sent, setSent] = React.useState(false);
  return (
    <section id="contact" style={{padding: '80px 0', background:'var(--ink)', color:'var(--paper)'}}>
      <div className="container">
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 48, alignItems:'flex-start'}}>
          <div>
            <div className="tag tag-yellow" style={{marginBottom: 16}}>STATUS: ACCEPTING WORK</div>
            <h2 style={{fontSize: 36, color:'var(--paper)', lineHeight: 1.2, marginBottom: 20}}>
              Ready to <span style={{color:'var(--accent)'}}>roar?</span>
            </h2>
            <p className="mono" style={{fontSize: 24, lineHeight: 1.4, marginBottom: 24, opacity: 0.85}}>
              Tell us about your project. A human replies within one business day, usually less. No call-then-call-again pipeline nonsense.
            </p>

            <div className="stack-16" style={{fontSize: 20}}>
              <div className="mono"><span style={{color:'var(--yellow)'}}>→ EMAIL</span> &nbsp; roar@liondigital.uz</div>
              <div className="mono"><span style={{color:'var(--yellow)'}}>→ PHONE</span> &nbsp; +998 71 000-LION</div>
              <div className="mono"><span style={{color:'var(--yellow)'}}>→ HQ</span> &nbsp;&nbsp;&nbsp;&nbsp; Amir Temur Ave 108, Tashkent</div>
              <div className="mono"><span style={{color:'var(--yellow)'}}>→ HOURS</span> &nbsp; MON–FRI · 09:00–18:00 GMT+5</div>
            </div>
          </div>

          <Win title="NEW_PROJECT.FORM" shadow>
            {!sent ? (
              <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}} className="stack-16">
                <div>
                  <label className="tiny" style={{display:'block', marginBottom: 6, color:'var(--ink)'}}>NAME</label>
                  <input required style={{width:'100%', padding:'10px 12px', border:'2px solid var(--ink)', background:'var(--cream)', color:'var(--ink)', fontFamily:'VT323, monospace', fontSize: 22}}/>
                </div>
                <div>
                  <label className="tiny" style={{display:'block', marginBottom: 6, color:'var(--ink)'}}>EMAIL</label>
                  <input type="email" required style={{width:'100%', padding:'10px 12px', border:'2px solid var(--ink)', background:'var(--cream)', color:'var(--ink)', fontFamily:'VT323, monospace', fontSize: 22}}/>
                </div>
                <div>
                  <label className="tiny" style={{display:'block', marginBottom: 6, color:'var(--ink)'}}>COMPANY & WEBSITE</label>
                  <input style={{width:'100%', padding:'10px 12px', border:'2px solid var(--ink)', background:'var(--cream)', color:'var(--ink)', fontFamily:'VT323, monospace', fontSize: 22}}/>
                </div>
                <div>
                  <label className="tiny" style={{display:'block', marginBottom: 6, color:'var(--ink)'}}>WHAT DO YOU NEED?</label>
                  <div style={{display:'flex', flexWrap:'wrap', gap: 6}}>
                    {['SEO','NEW WEBSITE','LARAVEL REBUILD','MIGRATION','AUDIT','NOT SURE'].map(t=>(
                      <label key={t} style={{display:'inline-flex', alignItems:'center', gap: 4, color:'var(--ink)'}}>
                        <input type="checkbox" style={{width: 14, height: 14, accentColor:'var(--accent)'}}/>
                        <span className="tiny" style={{color:'var(--ink)'}}>{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="tiny" style={{display:'block', marginBottom: 6, color:'var(--ink)'}}>TELL US MORE</label>
                  <textarea rows="4" style={{width:'100%', padding:'10px 12px', border:'2px solid var(--ink)', background:'var(--cream)', color:'var(--ink)', fontFamily:'VT323, monospace', fontSize: 22, lineHeight: 1.4, resize:'vertical'}}/>
                </div>
                <Btn variant="primary">
                  <span>SEND MESSAGE</span>
                  <Arrow/>
                </Btn>
              </form>
            ) : (
              <div className="mono" style={{fontSize: 22, lineHeight: 1.45}}>
                <TypeLine prompt=">" text="TRANSMISSION RECEIVED" cursor={false}/>
                <TypeLine prompt=">" text="ROUTING TO LION_HQ... OK" cursor={false}/>
                <TypeLine prompt=">" text="EXPECT REPLY WITHIN 1 BUSINESS DAY" cursor={true}/>
                <div style={{marginTop: 20}}>
                  <Btn onClick={()=>setSent(false)}>NEW MESSAGE</Btn>
                </div>
              </div>
            )}
          </Win>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  Hero, LogoWall, ServicesGrid, StatsStrip, ProcessSection,
  ManifestoSection, Testimonial, PricingPeek, ContactSection
});
