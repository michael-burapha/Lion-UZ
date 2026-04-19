/* ===== Tweaks Panel ===== */

function TweaksPanel({ tweaks, setTweak }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function handler(e) {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    }
    window.addEventListener('message', handler);
    window.parent.postMessage({type: '__edit_mode_available'}, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const persist = (edits) => {
    Object.entries(edits).forEach(([k,v]) => setTweak(k, v));
    window.parent.postMessage({type: '__edit_mode_set_keys', edits}, '*');
  };

  const accents = [
    {name:'Orange', value:'#E85D2F', deep:'#B8441F'},
    {name:'Red', value:'#C2281F', deep:'#8B1A14'},
    {name:'Yellow', value:'#F5C518', deep:'#C29A10'},
    {name:'Green', value:'#4A7C2E', deep:'#335818'},
    {name:'Blue', value:'#3A5BA0', deep:'#1E3878'},
    {name:'Ink', value:'#1A1A1A', deep:'#000'},
  ];

  if (!open) return null;

  return (
    <div className="tweaks-panel open">
      <Win title="TWEAKS.PREFS" striped shadow>
        <div style={{fontFamily:'Press Start 2P', fontSize: 11, marginBottom: 12}}>CUSTOMIZE</div>

        <div className="tweaks-row">
          <span className="small">ACCENT</span>
          <div className="swatch-group">
            {accents.map(a => (
              <button
                key={a.value}
                className={`swatch ${tweaks.accent === a.value ? 'active' : ''}`}
                style={{background: a.value}}
                title={a.name}
                onClick={() => {
                  const deep = a.deep;
                  document.documentElement.style.setProperty('--accent', a.value);
                  document.documentElement.style.setProperty('--accent-deep', deep);
                  persist({accent: a.value, accentDeep: deep});
                }}
              />
            ))}
          </div>
        </div>

        <div className="tweaks-row">
          <span className="small">ILLUSTRATIONS</span>
          <div className="toggle-pill">
            <button className={tweaks.illustrations ? 'on' : ''} onClick={()=>persist({illustrations: true})}>ON</button>
            <button className={!tweaks.illustrations ? 'on' : ''} onClick={()=>persist({illustrations: false})}>OFF</button>
          </div>
        </div>

        <div className="tweaks-row">
          <span className="small">SCANLINES</span>
          <div className="toggle-pill">
            <button className={tweaks.scanlines ? 'on' : ''} onClick={()=>persist({scanlines: true})}>ON</button>
            <button className={!tweaks.scanlines ? 'on' : ''} onClick={()=>persist({scanlines: false})}>OFF</button>
          </div>
        </div>

        <div style={{padding: '10px 0', borderBottom: '2px dotted var(--ink)'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 6}}>
            <span className="small">TICKER SPEED</span>
            <span className="tiny" style={{opacity: 0.7}}>{tweaks.tickerSpeed || 40}s / loop</span>
          </div>
          <input
            type="range"
            min={5}
            max={180}
            step={1}
            value={tweaks.tickerSpeed || 40}
            onChange={(e)=>persist({tickerSpeed: parseInt(e.target.value, 10)})}
            style={{width:'100%', accentColor:'var(--accent)'}}
          />
          <div style={{display:'flex', justifyContent:'space-between', fontSize: 10, fontFamily:'Press Start 2P', opacity: 0.5}}>
            <span>FAST</span><span>SLOW</span>
          </div>
        </div>

        <div style={{padding: '10px 0', borderBottom: '2px dotted var(--ink)'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 6}}>
            <span className="small">SOUNDTRACK BPM</span>
            <span className="tiny" style={{opacity: 0.7}}>{tweaks.bpm || 160} BPM</span>
          </div>
          <input
            type="range"
            min={20}
            max={160}
            step={1}
            value={tweaks.bpm || 160}
            onChange={(e)=>persist({bpm: parseInt(e.target.value, 10)})}
            style={{width:'100%', accentColor:'var(--accent)'}}
          />
          <div style={{display:'flex', gap: 4, marginTop: 6, flexWrap:'wrap'}}>
            {[40, 60, 80, 100, 120, 160].map(p => (
              <button
                key={p}
                onClick={()=>persist({bpm: p})}
                style={{
                  fontFamily:'Press Start 2P', fontSize: 9, padding:'4px 6px',
                  border:'2px solid var(--ink)',
                  background: (tweaks.bpm || 160) === p ? 'var(--ink)' : 'var(--paper)',
                  color: (tweaks.bpm || 160) === p ? 'var(--paper)' : 'var(--ink)',
                  cursor:'pointer',
                }}
              >{p}</button>
            ))}
          </div>
          <div className="tiny" style={{opacity: 0.55, marginTop: 6}}>
            RESTART SOUNDTRACK TO APPLY
          </div>
        </div>

        <div style={{marginTop: 12, paddingTop: 12, borderTop: '2px dashed var(--ink)'}}>
          <div className="tiny" style={{opacity: 0.6}}>SETTINGS PERSISTED VIA __edit_mode_set_keys</div>
        </div>
      </Win>
    </div>
  );
}

Object.assign(window, { TweaksPanel });
