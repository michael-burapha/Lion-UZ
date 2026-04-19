/* ===== Shared Components: Lion Digital Retro OS ===== */

// Pixel-art Lion logo (original illustration, drawn as SVG with pixel blocks)
function PixelLion({ size = 48, color }) {
  const c = color || '#E85D2F';
  const ink = '#1A1A1A';
  const cream = '#F4EEDC';
  // 16x16 grid of pixels
  const px = size / 16;
  const P = ({x, y, fill}) => <rect x={x*px} y={y*px} width={px} height={px} fill={fill} shapeRendering="crispEdges"/>;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{imageRendering:'pixelated'}}>
      {/* Mane */}
      {[[3,3],[4,2],[5,2],[10,2],[11,2],[12,3],[2,4],[13,4],[2,5],[13,5],[2,6],[13,6],[2,7],[13,7],[3,8],[12,8],[3,9],[12,9],[4,10],[11,10]].map(([x,y],i)=><P key={'m'+i} x={x} y={y} fill={c}/>)}
      {/* Face */}
      {[[5,3],[6,3],[7,3],[8,3],[9,3],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5],[12,5],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6],[11,6],[12,6],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7],[10,7],[11,7],[12,7],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8],[11,8],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9],[10,9],[11,9],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10]].map(([x,y],i)=><P key={'f'+i} x={x} y={y} fill={cream}/>)}
      {/* Eyes */}
      {[[5,6],[10,6]].map(([x,y],i)=><P key={'e'+i} x={x} y={y} fill={ink}/>)}
      {/* Nose */}
      <P x={7} y={8} fill={ink}/>
      <P x={8} y={8} fill={ink}/>
      {/* Mouth */}
      <P x={7} y={9} fill={ink}/>
      <P x={8} y={9} fill={ink}/>
      {/* Whiskers */}
      <P x={3} y={9} fill={ink}/>
      <P x={12} y={9} fill={ink}/>
    </svg>
  );
}

function Logo({ size = 40 }) {
  return (
    <div style={{display:'flex', alignItems:'center', gap: 10}}>
      <PixelLion size={size}/>
      <div style={{display:'flex', flexDirection:'column', lineHeight: 1}}>
        <span className="pixel" style={{fontSize: 14, letterSpacing: 0}}>LION</span>
        <span className="tiny" style={{marginTop: 3, color:'var(--accent)'}}>DIGITAL_</span>
      </div>
    </div>
  );
}

// Window chrome
function Win({ title, children, accent, striped, shadow, style, dots = 3, close = true, icon }) {
  const titleStyle = accent ? { background: 'var(--accent)', color: 'var(--paper)' } : {};
  return (
    <div className={`window ${shadow ? 'shadow-lg' : ''}`} style={style}>
      <div className={`window-title ${striped ? 'striped' : ''}`} style={accent ? titleStyle : {}}>
        {striped ? (
          <span className="title-text" style={accent ? titleStyle : {}}>
            {icon && <span style={{marginRight: 6}}>{icon}</span>}
            {title}
          </span>
        ) : (
          <>
            <div className="window-dots">
              {Array.from({length: dots}).map((_, i) => (
                <span key={i} className={i === 0 ? 'filled' : ''}/>
              ))}
            </div>
            <span style={{flex: 1}}>{icon && <span style={{marginRight: 6}}>{icon}</span>}{title}</span>
            {close && <div className="window-close" aria-label="close"/>}
          </>
        )}
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}

// Blinking terminal line
function TypeLine({ prompt = '>', text, cursor = true, color }) {
  return (
    <div className="mono" style={{fontSize: 20, color: color || 'var(--ink)'}}>
      <span style={{color: 'var(--accent)'}}>{prompt}</span> <span className={cursor ? 'cursor' : ''}>{text}</span>
    </div>
  );
}

// Tag
function Tag({ children, variant }) {
  return <span className={`tag ${variant ? 'tag-' + variant : ''}`}>{children}</span>;
}

// Button
function Btn({ children, variant = '', onClick, href }) {
  const cls = `btn ${variant ? 'btn-' + variant : ''}`;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button className={cls} onClick={onClick}>{children}</button>;
}

// Pixel arrow
function Arrow({ dir = 'right', size = 16, color = 'currentColor' }) {
  const rotate = { right: 0, left: 180, up: -90, down: 90 }[dir];
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{transform:`rotate(${rotate}deg)`, imageRendering:'pixelated'}}>
      {[[6,3],[7,3],[7,4],[8,4],[8,5],[9,5],[9,6],[10,6],[10,7],[11,7],[11,8],[10,8],[10,9],[9,9],[9,10],[8,10],[8,11],[7,11],[7,12],[6,12]].map(([x,y],i)=>
        <rect key={i} x={x} y={y} width={1} height={1} fill={color} shapeRendering="crispEdges"/>
      )}
      {/* shaft */}
      {Array.from({length: 8}).map((_,i)=><rect key={'s'+i} x={2+i} y={7} width={1} height={2} fill={color} shapeRendering="crispEdges"/>)}
    </svg>
  );
}

// Desktop icon (pixel art icons for sections)
function DesktopIcon({ label, children }) {
  return (
    <div className="desktop-icon">
      <div className="icon-art" style={{width: 48, height: 48, display: 'grid', placeItems: 'center'}}>
        {children}
      </div>
      <div className="desktop-icon-label">{label}</div>
    </div>
  );
}

// Pixel icon primitives
function IconFolder({ size = 48, color = '#E85D2F' }) {
  const ink = '#1A1A1A', c = color;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{imageRendering:'pixelated'}}>
      <rect x="1" y="3" width="5" height="1" fill={ink} shapeRendering="crispEdges"/>
      <rect x="1" y="4" width="14" height="1" fill={ink} shapeRendering="crispEdges"/>
      <rect x="1" y="5" width="1" height="8" fill={ink} shapeRendering="crispEdges"/>
      <rect x="14" y="5" width="1" height="8" fill={ink} shapeRendering="crispEdges"/>
      <rect x="1" y="13" width="14" height="1" fill={ink} shapeRendering="crispEdges"/>
      <rect x="2" y="5" width="12" height="8" fill={c} shapeRendering="crispEdges"/>
    </svg>
  );
}

function IconChart({ size = 48 }) {
  const ink = '#1A1A1A', c = '#E85D2F', y = '#F5C518';
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{imageRendering:'pixelated'}}>
      <rect x="1" y="1" width="14" height="14" fill="none" stroke={ink} strokeWidth="1" shapeRendering="crispEdges"/>
      <rect x="3" y="9" width="2" height="4" fill={c}/>
      <rect x="6" y="6" width="2" height="7" fill={y}/>
      <rect x="9" y="4" width="2" height="9" fill={c}/>
      <rect x="12" y="7" width="2" height="6" fill={ink}/>
    </svg>
  );
}

function IconCode({ size = 48 }) {
  const ink = '#1A1A1A', c = '#E85D2F';
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{imageRendering:'pixelated'}}>
      <rect x="1" y="2" width="14" height="12" fill="none" stroke={ink} strokeWidth="1" shapeRendering="crispEdges"/>
      <rect x="1" y="2" width="14" height="2" fill={ink}/>
      {/* < */}
      <rect x="4" y="8" width="1" height="1" fill={c}/>
      <rect x="3" y="9" width="1" height="1" fill={c}/>
      <rect x="4" y="10" width="1" height="1" fill={c}/>
      {/* > */}
      <rect x="11" y="8" width="1" height="1" fill={c}/>
      <rect x="12" y="9" width="1" height="1" fill={c}/>
      <rect x="11" y="10" width="1" height="1" fill={c}/>
      {/* / */}
      <rect x="9" y="7" width="1" height="1" fill={ink}/>
      <rect x="8" y="9" width="1" height="1" fill={ink}/>
      <rect x="7" y="11" width="1" height="1" fill={ink}/>
    </svg>
  );
}

function IconGlobe({ size = 48 }) {
  const ink = '#1A1A1A', c = '#E85D2F';
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{imageRendering:'pixelated'}}>
      {[[6,2],[7,2],[8,2],[9,2],[4,3],[5,3],[10,3],[11,3],[3,4],[12,4],[2,5],[13,5],[2,6],[13,6],[2,7],[13,7],[2,8],[13,8],[2,9],[13,9],[2,10],[13,10],[3,11],[12,11],[4,12],[5,12],[10,12],[11,12],[6,13],[7,13],[8,13],[9,13]].map(([x,y],i)=>
        <rect key={i} x={x} y={y} width="1" height="1" fill={ink}/>
      )}
      {[[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5],[12,5],[7,3],[8,3],[7,12],[8,12]].map(([x,y],i)=>
        <rect key={'a'+i} x={x} y={y} width="1" height="1" fill={c}/>
      )}
    </svg>
  );
}

function IconStar({ size = 48 }) {
  const ink = '#1A1A1A', y = '#F5C518';
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{imageRendering:'pixelated'}}>
      {[[7,1],[8,1],[7,2],[8,2],[6,3],[7,3],[8,3],[9,3],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],[14,4],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5],[12,5],[13,5],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6],[11,6],[12,6],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7],[10,7],[11,7],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8],[11,8],[3,9],[4,9],[5,9],[10,9],[11,9],[12,9],[2,10],[3,10],[11,10],[12,10]].map(([x,y],i)=>
        <rect key={i} x={x} y={y} width="1" height="1" fill={y}/>
      )}
      {[[7,6],[8,6]].map(([x,y],i)=><rect key={'c'+i} x={x} y={y} width="1" height="1" fill={ink}/>)}
    </svg>
  );
}

function IconMail({ size = 48 }) {
  const ink = '#1A1A1A', c = '#F4EEDC';
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{imageRendering:'pixelated'}}>
      <rect x="1" y="4" width="14" height="9" fill={c} stroke={ink} strokeWidth="1" shapeRendering="crispEdges"/>
      <rect x="1" y="4" width="14" height="1" fill={ink}/>
      <rect x="1" y="12" width="14" height="1" fill={ink}/>
      <rect x="1" y="4" width="1" height="9" fill={ink}/>
      <rect x="14" y="4" width="1" height="9" fill={ink}/>
      {/* envelope fold */}
      {[[2,5],[13,5],[3,6],[12,6],[4,7],[11,7],[5,8],[10,8],[6,9],[9,9],[7,10],[8,10]].map(([x,y],i)=>
        <rect key={i} x={x} y={y} width="1" height="1" fill={ink}/>
      )}
    </svg>
  );
}

// CRT monitor frame
function CRTMonitor({ children, width = '100%' }) {
  return (
    <div style={{width}}>
      <div style={{
        background: 'var(--ink)',
        padding: 14,
        border: '3px solid var(--ink)',
        borderRadius: 4,
        boxShadow: '8px 8px 0 var(--ink)'
      }}>
        <div style={{
          background: 'var(--cream)',
          border: '3px solid #0a0a0a',
          padding: 16,
          position: 'relative',
          overflow: 'hidden',
          minHeight: 160
        }}>
          {children}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'repeating-linear-gradient(0deg, transparent 0 2px, rgba(0,0,0,0.06) 2px 3px)'
          }}/>
        </div>
      </div>
      {/* Stand */}
      <div style={{
        width: 80, height: 8, background: 'var(--ink)',
        margin: '0 auto'
      }}/>
      <div style={{
        width: 120, height: 6, background: 'var(--ink)',
        margin: '0 auto'
      }}/>
    </div>
  );
}

// Sparkle decoration
function Sparkle({ x, y, delay = 0, size = 12 }) {
  const ink = '#1A1A1A';
  return (
    <div style={{position: 'absolute', left: x, top: y, animation: `twinkle 2s infinite`, animationDelay: `${delay}s`}}>
      <svg width={size} height={size} viewBox="0 0 12 12" style={{imageRendering:'pixelated'}}>
        <rect x="5" y="0" width="2" height="2" fill={ink}/>
        <rect x="5" y="10" width="2" height="2" fill={ink}/>
        <rect x="0" y="5" width="2" height="2" fill={ink}/>
        <rect x="10" y="5" width="2" height="2" fill={ink}/>
        <rect x="5" y="5" width="2" height="2" fill={ink}/>
      </svg>
    </div>
  );
}

// Pixel heart / arrow / etc miscellaneous
function Pixel({ map, size = 16, scale = 2, color = 'var(--ink)' }) {
  return (
    <svg width={size * scale} height={size * scale} viewBox={`0 0 ${size} ${size}`} style={{imageRendering:'pixelated'}}>
      {map.map(([x, y], i) => <rect key={i} x={x} y={y} width="1" height="1" fill={color}/>)}
    </svg>
  );
}

// Pixel bar chart
function PixelBars({ data, max = 100, accent }) {
  return (
    <div className="stack-8">
      {data.map((d, i) => (
        <div key={i} className="bar-row">
          <div style={{width: 140, fontSize: 16}} className="small">{d.label}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{width: `${(d.value / max) * 100}%`, background: accent || 'var(--accent)'}}/>
          </div>
          <div style={{width: 60, textAlign: 'right', fontSize: 18}}>{d.value}{d.suffix || ''}</div>
        </div>
      ))}
    </div>
  );
}

// Section heading with number
function SectionTitle({ num, title, subtitle }) {
  return (
    <div style={{marginBottom: 32}}>
      <div className="section-title">
        <span className="num">{num}</span>
        <h2 style={{fontSize: 20}}>{title}</h2>
      </div>
      {subtitle && <p style={{fontSize: 22, maxWidth: 640, color: 'var(--ink-soft)'}}>{subtitle}</p>}
    </div>
  );
}

// Export
Object.assign(window, {
  PixelLion, Logo, Win, TypeLine, Tag, Btn, Arrow,
  DesktopIcon, IconFolder, IconChart, IconCode, IconGlobe, IconStar, IconMail,
  CRTMonitor, Sparkle, Pixel, PixelBars, SectionTitle
});
