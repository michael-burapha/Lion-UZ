/* ===== Work / Case Studies Page ===== */

function WorkHero() {
  return (
    <section style={{padding: '48px 0 24px'}}>
      <div className="container">
        <div style={{display:'flex', gap: 8, marginBottom: 16}}>
          <Tag variant="ink">/WORK</Tag>
          <Tag variant="accent">12 CASE STUDIES</Tag>
          <Tag>2021–2026</Tag>
        </div>
        <h1 style={{fontSize: 44, lineHeight: 1.15, maxWidth: 900, marginBottom: 20}}>
          Receipts, not <span style={{color:'var(--accent)'}}>rhetoric.</span>
        </h1>
        <p className="mono" style={{fontSize: 24, maxWidth: 760, lineHeight: 1.4}}>
          Every case study below has numbers we can defend in a deposition.
          Client names obscured where NDA'd. Real metrics, real dashboards,
          real sources cited.
        </p>
      </div>
    </section>
  );
}

function CaseCard({ data, featured }) {
  return (
    <div className={`window hover-lift`} style={featured ? {gridColumn:'span 2'} : {}}>
      <div className="window-title">
        <div className="window-dots"><span className="filled"/><span/><span/></div>
        <span style={{flex: 1}}>/WORK/{data.slug}</span>
        <span style={{opacity: 0.7}}>{data.year}</span>
      </div>
      <div className="window-body" style={{padding: 0}}>
        {/* Visual */}
        <div style={{
          background: data.color,
          borderBottom: '3px solid var(--ink)',
          padding: '32px 24px',
          position: 'relative',
          overflow: 'hidden',
          minHeight: featured ? 220 : 180,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.12,
            backgroundImage:'repeating-linear-gradient(45deg, var(--ink) 0 2px, transparent 2px 10px)'
          }}/>
          <div style={{textAlign:'center', position: 'relative', zIndex: 1}}>
            <div style={{fontFamily:'Press Start 2P', fontSize: featured ? 36 : 28, color:'var(--paper)', marginBottom: 8}}>
              {data.result}
            </div>
            <div className="tiny" style={{color:'var(--paper)', opacity: 0.9}}>{data.metric}</div>
          </div>
        </div>

        <div style={{padding: 20}}>
          <div style={{display:'flex', gap: 6, marginBottom: 10, flexWrap:'wrap'}}>
            <Tag>{data.country}</Tag>
            <Tag variant="yellow">{data.industry}</Tag>
            {data.tags.map(t => <Tag key={t}>{t}</Tag>)}
          </div>
          <h3 style={{fontSize: 14, marginBottom: 6}}>{data.client}</h3>
          <div className="mono" style={{fontSize: 20, color:'var(--accent-deep)', marginBottom: 10}}>{data.tagline}</div>
          <p className="mono" style={{fontSize: 20, lineHeight: 1.4, marginBottom: 14}}>{data.summary}</p>

          <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 0, border:'2px solid var(--ink)', marginBottom: 14}}>
            {data.stats.map((s, i)=>(
              <div key={i} style={{
                padding: '8px 10px',
                borderRight: i < data.stats.length-1 ? '2px solid var(--ink)' : 'none',
                textAlign:'center', background: i===1?'var(--cream)':'var(--paper)'
              }}>
                <div style={{fontFamily:'Press Start 2P', fontSize: 13, color:'var(--accent)', lineHeight: 1.4}}>{s.value}</div>
                <div className="tiny" style={{opacity: 0.7, marginTop: 4}}>{s.label}</div>
              </div>
            ))}
          </div>

          <a href="#" className="tiny" style={{color:'var(--ink)', textDecoration:'underline'}}>
            READ FULL CASE STUDY →
          </a>
        </div>
      </div>
    </div>
  );
}

function WorkGrid() {
  const cases = [
    {
      slug:'acme-retail-uk',
      client:'ACME RETAIL',
      tagline:'WordPress to Laravel in 6 weeks.',
      summary:'£40M UK retailer drowning in plugins. We migrated to Laravel + Filament, rebuilt the checkout, and didn\'t lose a single ranking in the process.',
      country:'UK', industry:'E-COMMERCE', year:'2025',
      tags:['LARAVEL','SEO','MIGRATION'],
      result:'+312%', metric:'ORGANIC TRAFFIC · 90 DAYS',
      color:'var(--accent)',
      stats:[{value:'1.1s',label:'LCP'},{value:'+312%',label:'TRAFFIC'},{value:'0',label:'RANKINGS LOST'}],
      featured: true,
    },
    {
      slug:'kobenhavnerbrygg-dk',
      client:'KØBENHAVNERBRYGG',
      tagline:'Nordic craft brewery goes headless.',
      summary:'Danish brewery needed a D2C store for EU shipping. Nuxt + Shopify Plus + custom age-gate. Launched ahead of schedule.',
      country:'DK', industry:'D2C', year:'2025',
      tags:['NUXT','SHOPIFY','EU'],
      result:'3.4×', metric:'REVENUE YOY',
      color:'var(--green)',
      stats:[{value:'3.4×',label:'REVENUE'},{value:'94%',label:'CSAT'},{value:'12',label:'WEEKS'}],
    },
    {
      slug:'samarkand-silk',
      client:'SAMARKAND SILK CO.',
      tagline:'Uzbek export brand meets Europe.',
      summary:'Heritage silk producer with zero digital presence. We built the brand, shipped a trilingual site (EN/RU/UZ), and booked their first 40 wholesale accounts.',
      country:'UZ', industry:'EXPORT', year:'2024',
      tags:['BRAND','LARAVEL','I18N'],
      result:'+£240k', metric:'WHOLESALE BOOKED',
      color:'var(--yellow)',
      stats:[{value:'40',label:'B2B ACCOUNTS'},{value:'3',label:'LANGUAGES'},{value:'£240k',label:'BOOKED'}],
    },
    {
      slug:'northbank-fm',
      client:'NORTHBANK FM',
      tagline:'Podcast network, better search.',
      summary:'Six-podcast London network. Full schema rollout, transcript indexing, 1,100 pages optimized. Now #1 for 47 high-intent keywords.',
      country:'UK', industry:'MEDIA', year:'2024',
      tags:['SEO','SCHEMA','CONTENT'],
      result:'47', metric:'#1 RANKINGS',
      color:'var(--ink)',
      stats:[{value:'47',label:'#1 RANKS'},{value:'1.1k',label:'PAGES'},{value:'+208%',label:'TRAFFIC'}],
    },
    {
      slug:'trio-tech-dk',
      client:'TRIO TECH ApS',
      tagline:'SaaS landing page that converts.',
      summary:'B2B SaaS (HR tools) needed a marketing site rebuild. Six pages, one demo flow, free trial signup wired to Stripe. Conversion rate doubled in month one.',
      country:'DK', industry:'SAAS', year:'2023',
      tags:['SAAS','LARAVEL','CRO'],
      result:'2.1×', metric:'TRIAL CONVERSIONS',
      color:'var(--blue)',
      stats:[{value:'2.1×',label:'CVR'},{value:'1.4s',label:'LCP'},{value:'6',label:'WEEKS'}],
    },
    {
      slug:'caravan-logistics-kz',
      client:'CARAVAN CO.',
      tagline:'Logistics quote portal, rebuilt.',
      summary:'Central Asian freight company. Replaced a 2013 PHP portal with a Laravel + Livewire quote engine. 80% less email, 3× more bookings.',
      country:'KZ', industry:'LOGISTICS', year:'2023',
      tags:['LARAVEL','PORTAL','LIVEWIRE'],
      result:'-80%', metric:'QUOTE EMAIL VOLUME',
      color:'var(--accent-deep)',
      stats:[{value:'3×',label:'BOOKINGS'},{value:'-80%',label:'EMAIL'},{value:'45',label:'USERS'}],
    },
  ];

  return (
    <section style={{padding: '24px 0 64px'}}>
      <div className="container">
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 1fr',
          gap: 24,
        }}>
          {cases.map((c, i)=><CaseCard key={c.slug} data={c} featured={c.featured}/>)}
        </div>
      </div>
    </section>
  );
}

function IndustryBars() {
  return (
    <section style={{padding: '64px 0', background:'var(--cream-deep)', borderTop:'3px solid var(--ink)', borderBottom:'3px solid var(--ink)'}}>
      <div className="container">
        <SectionTitle num="BY INDUSTRY" title="WHO WE WORK WITH" subtitle="A rough breakdown of the last 48 projects by sector."/>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 48}}>
          <Win title="BY_SECTOR.LOG">
            <PixelBars data={[
              {label:'E-COMMERCE', value: 36, suffix:'%'},
              {label:'SAAS & TECH', value: 24, suffix:'%'},
              {label:'MEDIA & PUB', value: 14, suffix:'%'},
              {label:'EXPORT / D2C', value: 12, suffix:'%'},
              {label:'LOGISTICS', value: 8, suffix:'%'},
              {label:'OTHER', value: 6, suffix:'%'},
            ]} max={40}/>
          </Win>
          <Win title="BY_REGION.LOG" accent>
            <PixelBars data={[
              {label:'UK', value: 38, suffix:'%'},
              {label:'DENMARK', value: 22, suffix:'%'},
              {label:'UZBEKISTAN', value: 18, suffix:'%'},
              {label:'KAZAKHSTAN', value: 12, suffix:'%'},
              {label:'GERMANY', value: 6, suffix:'%'},
              {label:'OTHER EU', value: 4, suffix:'%'},
            ]} max={40} accent="var(--yellow)"/>
          </Win>
        </div>
      </div>
    </section>
  );
}

function WorkCTA() {
  return (
    <section style={{padding: '80px 0'}}>
      <div className="container">
        <div className="window shadow-lg" style={{background: 'var(--accent)', color: 'var(--paper)'}}>
          <div className="window-title" style={{background:'var(--paper)', color:'var(--ink)'}}>
            <div className="window-dots">
              <span className="filled"/><span/><span/>
            </div>
            <span style={{flex: 1}}>NEXT_CASE.TXT</span>
          </div>
          <div className="window-body" style={{padding: 48, textAlign:'center', background:'var(--accent)'}}>
            <h2 style={{fontSize: 32, marginBottom: 16, color:'var(--paper)'}}>Your case study goes here.</h2>
            <p className="mono" style={{fontSize: 24, lineHeight: 1.4, maxWidth: 640, margin: '0 auto 28px'}}>
              If your site is slow, your rankings are sliding, or your stack is held together with prayers — let's talk.
            </p>
            <Btn variant="yellow" href="index.html#contact">
              <span>START A PROJECT</span>
              <Arrow/>
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkPage() {
  return (
    <>
      <WorkHero/>
      <WorkGrid/>
      <IndustryBars/>
      <WorkCTA/>
    </>
  );
}

Object.assign(window, { WorkPage });
