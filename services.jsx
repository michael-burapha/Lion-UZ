/* ===== Services Page ===== */

function ServicesHero() {
  return (
    <section style={{padding: '48px 0 24px'}}>
      <div className="container">
        <div style={{display:'flex', gap: 8, marginBottom: 16}}>
          <Tag variant="ink">/SERVICES</Tag>
          <Tag>2 DISCIPLINES · 1 STUDIO</Tag>
        </div>
        <h1 style={{width: 900}}>
          We do <span style={{color:'var(--accent)'}}>two things</span>. <br/>We do them
          <br/>unreasonably well.
        </h1>
        <p className="mono" style={{fontSize: 24, maxWidth: 760, lineHeight: 1.4}}>
          Search engine optimization and web development. That's the whole menu.
          If you need a social media intern, hire one. If you need a site that
          ranks and ships, keep reading.
        </p>
      </div>
    </section>
  );
}

function ServiceDetail({ num, title, tagline, lead, features, deliverables, price, duration, tech, color }) {
  return (
    <section style={{padding: '40px 0', borderTop: '3px solid var(--ink)'}}>
      <div className="container">
        <div style={{display:'grid', gridTemplateColumns: '200px 1fr', gap: 40, alignItems:'flex-start'}}>
          {/* Sidebar */}
          <div style={{position: 'sticky', top: 80}}>
            <div style={{
              width: 120, height: 120, border:'3px solid var(--ink)', background: color,
              display:'grid', placeItems:'center', marginBottom: 14,
              boxShadow: '6px 6px 0 var(--ink)'
            }}>
              <div style={{fontFamily:'Press Start 2P', fontSize: 36, color:'var(--paper)'}}>{num}</div>
            </div>
            <div className="tiny" style={{opacity: 0.6}}>SERVICE ID #{num}</div>
          </div>

          {/* Content */}
          <div>
            <h2 style={{fontSize: 36, marginBottom: 8}}>{title}</h2>
            <div className="mono" style={{fontSize: 28, color: 'var(--accent-deep)', marginBottom: 24}}>{tagline}</div>
            <p className="mono" style={{fontSize: 24, lineHeight: 1.45, maxWidth: 720, marginBottom: 32}}>{lead}</p>

            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 20, marginBottom: 32}}>
              <Win title="WHAT'S INCLUDED">
                <ul style={{listStyle:'none', fontSize: 22, lineHeight: 1.5}}>
                  {features.map((f, i)=>(
                    <li key={i} style={{display:'flex', gap: 10, padding:'4px 0', borderBottom: i<features.length-1?'2px dotted var(--ink)':'none'}}>
                      <span style={{color:'var(--accent)', fontFamily:'Press Start 2P', fontSize: 11}}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </Win>

              <Win title="YOU GET">
                <ul style={{listStyle:'none', fontSize: 22, lineHeight: 1.5}}>
                  {deliverables.map((f, i)=>(
                    <li key={i} style={{display:'flex', gap: 10, padding:'4px 0', borderBottom: i<deliverables.length-1?'2px dotted var(--ink)':'none'}}>
                      <span style={{color:'var(--accent)', fontFamily:'Press Start 2P', fontSize: 11}}>▸</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </Win>
            </div>

            <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 0, border: '3px solid var(--ink)', marginBottom: 24}}>
              <div style={{padding: 16, borderRight:'3px solid var(--ink)'}}>
                <div className="tiny" style={{marginBottom: 4, opacity: 0.7}}>FROM</div>
                <div style={{fontFamily:'Press Start 2P', fontSize: 22, color:'var(--accent)'}}>{price}</div>
              </div>
              <div style={{padding: 16, borderRight:'3px solid var(--ink)'}}>
                <div className="tiny" style={{marginBottom: 4, opacity: 0.7}}>TIMELINE</div>
                <div style={{fontFamily:'Press Start 2P', fontSize: 13, lineHeight: 1.5}}>{duration}</div>
              </div>
              <div style={{padding: 16}}>
                <div className="tiny" style={{marginBottom: 4, opacity: 0.7}}>STACK</div>
                <div className="mono" style={{fontSize: 20}}>{tech}</div>
              </div>
            </div>

            <Btn variant="primary" href="index.html#contact">
              <span>BOOK A DISCOVERY CALL</span>
              <Arrow/>
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const faqs = [
    {q: 'Do you charge in £, $ or UZS?', a: 'Your call. We invoice in GBP, USD, EUR, DKK or UZS. No hidden FX spreads; we use mid-market rates on invoice date.'},
    {q: 'Who owns the code?', a: 'You do. Every line. We hand over a clean Git repo, a runbook, and a 45-minute Loom walkthrough. Leave us anytime; the lights stay on.'},
    {q: 'Are you actually good at SEO?', a: 'We will send you three case studies before you sign anything. If our numbers do not impress you, we will introduce you to someone whose do.'},
    {q: 'Why Laravel and not WordPress?', a: 'Because WordPress is a CMS pretending to be a framework. Laravel is a framework that happens to include a lovely CMS when we build one. Performance, security, and your dev team will thank us.'},
    {q: 'Can you work with our existing team?', a: 'Gladly. About 40% of our work is alongside in-house teams — we play the specialist on SEO or the senior engineer on a crunch sprint.'},
    {q: 'What about ongoing support?', a: 'Optional retainer from £2,400/mo (rolling, 30-day cancellation). Or pay per change. Or walk away entirely. Genuinely fine either way.'},
  ];
  return (
    <section style={{padding: '80px 0', background:'var(--cream-deep)', borderTop:'3px solid var(--ink)', borderBottom:'3px solid var(--ink)'}}>
      <div className="container">
        <SectionTitle num="FAQ" title="FREQUENTLY ASKED" subtitle="The questions every prospect eventually emails us. Here answered once, permanently."/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 20}}>
          {faqs.map((f, i) => (
            <details key={i} className="pixel-box" style={{background:'var(--paper)', cursor:'pointer'}}>
              <summary style={{fontFamily:'Press Start 2P', fontSize: 12, lineHeight: 1.6, listStyle:'none', cursor:'pointer', display:'flex', gap: 10, alignItems:'flex-start'}}>
                <span style={{color:'var(--accent)'}}>▸</span>
                <span>{f.q}</span>
              </summary>
              <p className="mono" style={{fontSize: 22, lineHeight: 1.4, marginTop: 12, paddingLeft: 24}}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <ServicesHero/>
      <ServiceDetail
        num="01"
        title="SEO & Search"
        tagline="Get found. Stay found."
        lead="Technical SEO, content architecture, and the unglamorous plumbing that makes Google actually understand your site. We do audits that engineers respect and content work that copywriters don't resent."
        features={[
          'Technical audit (Screaming Frog + Ahrefs + manual)',
          'Core Web Vitals fixes (LCP, INP, CLS)',
          'Schema.org markup across templates',
          'Internal linking architecture',
          'Content briefs + optimization',
          'hreflang for multi-language sites',
          'Monthly 2-page report (no 40-page PDFs)',
        ]}
        deliverables={[
          'Written audit (Notion doc, 20–40 pages)',
          'Prioritized Linear roadmap',
          'Implementation (our devs or yours)',
          'GSC + GA4 dashboards you will actually read',
          'Monthly check-in call (30 min)',
          'Rank tracker access (AccuRanker)',
        ]}
        price="£1,800 /mo"
        duration="3-MONTH MIN"
        tech="Ahrefs · Screaming Frog · GSC"
        color="var(--accent)"
      />

      <ServiceDetail
        num="02"
        title="Web Development"
        tagline="Websites that scale."
        lead="Custom websites in Laravel — the framework your developers will thank us for. Clean Blade templates, Livewire where it earns its keep, Nuxt or Alpine on the front-end. CMS backends non-technical marketers actually use."
        features={[
          'Laravel 11 with Livewire 3',
          'Filament admin panel (CMS)',
          'Tailwind CSS + custom design system',
          'Multi-language (EN / RU / UZ / DA)',
          'Shopify Plus themes & apps',
          'Headless commerce with Nuxt',
          '99.9% uptime hosting on Forge + Vultr',
        ]}
        deliverables={[
          'Figma file (source of truth)',
          'Production Laravel repo (MIT license)',
          'Staging + production environments',
          'Loom walkthroughs for your team',
          '45-day post-launch warranty',
          'Documented runbook',
        ]}
        price="£8,000"
        duration="6–12 WEEKS"
        tech="Laravel · Livewire · Filament · Tailwind"
        color="var(--ink)"
      />

      <FaqSection/>
    </>
  );
}

Object.assign(window, { ServicesPage });
