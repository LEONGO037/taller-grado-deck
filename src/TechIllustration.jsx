import { useId } from 'react';

const glyphs = {
  reference:'M-22-8Q0-28 22-8V10Q0 0-22 10ZM0-18V5',
  question:'M-11-10C-11-28 18-25 14-8C12 0 0 0 0 9M0 19v1',
  analysis:'M-19 17V-3M-6 17V-18M7 17V3M20 17V-11',
  rf:'M-22-13l6 6 10-13M-2-13h24M-22 8l6 6 10-13M-2 8h24',
  design:'M0-24l26 14L0 5-26-10ZM-26 2L0 17 26 2M-26 14L0 29 26 14',
  build:'M-13-14l-15 14 15 14M13-14L28 0 13 14M6-22-6 22',
  goal:'M-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0M-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0M0 0 27-27M17-27h10v10',
  trace:'M-4-9l7-7a12 12 0 0 1 17 17l-7 7M4 9l-7 7a12 12 0 0 1-17-17l7-7M-8 8 8-8',
  text:'M-25 0v1M-17-8V8M-9-18V18M0-25V25M9-13V13M17-20V20M25-5V5',
  human:'M-10-13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M-23 25c0-28 46-28 46 0M15 3l7 7 13-16',
  export:'M-20 18V-6Q-20-12-14-12H-3M-20 18H18V7M-4 4 24-24M9-24h15v15',
  boundary:'M0-26 24-16V0Q23 19 0 29Q-23 19-24 0V-16ZM-11 0h22',
  rnf:'M0-26 24-16V0Q23 19 0 29Q-23 19-24 0V-16ZM-11 0l8 8L13-9',
  test:'M-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0M-12 0l9 9L14-12',
  hu:'M-22-13Q-22-23-12-23H16Q26-23 26-13V7Q26 17 16 17H-5L-19 28V17Q-22 17-22 7ZM-11-8H15M-11 3H7',
};

export default function TechIllustration({ kind, className = '' }) {
  const id = useId().replace(/:/g, '');
  const seed = [...(kind || '')].reduce((n,c)=>n+c.charCodeAt(0),0);
  return <svg className={`card-visual tech-art tech-${kind} ${className}`} viewBox="0 0 240 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id={`wash-${id}`}><stop stopColor="#38bdf8" stopOpacity=".35"/><stop offset="1" stopColor="#2563eb" stopOpacity="0"/></radialGradient>
      <linearGradient id={`core-${id}`} x2="1" y2="1"><stop stopColor="#2563eb"/><stop offset="1" stopColor="#0e7490"/></linearGradient>
    </defs>
    <ellipse cx="120" cy="60" rx="110" ry="58" fill={`url(#wash-${id})`}/>
    <g className="tech-orbit" style={{animationDelay:`${-(seed%13)}s`}}>
      <ellipse cx="120" cy="60" rx="91" ry="37" fill="none" stroke="var(--card-line)" strokeOpacity=".45" strokeDasharray="2 7"/>
      <ellipse cx="120" cy="60" rx="65" ry="47" fill="none" stroke="var(--card-line)" strokeOpacity=".3" transform="rotate(-25 120 60)"/>
      {[0,1,2,3,4,5].map(n=><circle key={n} cx={120+Math.cos(n*Math.PI/3)*91} cy={60+Math.sin(n*Math.PI/3)*37} r={n%2?3:5} fill={n%2?'#06b6d4':'var(--card-line)'}/>)}
    </g>
    <path className="tech-stream" d="M12 79C43 79 43 31 81 44M159 76C197 91 185 26 230 33" fill="none" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 9"/>
    <g className="tech-core">
      <path d="M78 38C87 12 131 10 154 28C181 49 163 89 140 102C114 116 76 92 74 68C73 56 74 49 78 38Z" fill={`url(#core-${id})`} opacity=".16"/>
      <circle cx="120" cy="60" r="37" fill={`url(#core-${id})`}/>
      <path className="tech-glyph" transform="translate(120 60) scale(.85)" d={glyphs[kind]||glyphs.design} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <g className="tech-satellite" fill="none" stroke="var(--card-ink)" strokeWidth="2" strokeLinecap="round"><path d="M30 32l-7 6 7 6m12-12 7 6-7 6M192 86h18m-9-9v18"/><circle cx="192" cy="27" r="6" stroke="#0891b2"/></g>
  </svg>;
}
