import { useContext, useEffect, useRef, useState } from 'react';
import { useAnimationFrame, useInView } from 'motion/react';
import { AnimationContext } from './graphics';

// Deterministic geometry: the same composition on every visit, with no assets to load.
const SHELL_COUNT = 820;
const CORE_COUNT = 420;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const shell = Array.from({ length: SHELL_COUNT }, (_, i) => {
  const y = 1 - (i / (SHELL_COUNT - 1)) * 2;
  const radius = Math.sqrt(1 - y * y);
  return { x: Math.cos(i * GOLDEN_ANGLE) * radius, y, z: Math.sin(i * GOLDEN_ANGLE) * radius };
});

function samplePolyline(points, fraction) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let distance = fraction * lengths.reduce((sum, n) => sum + n, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (distance <= lengths[i] || i === lengths.length - 1) {
      const t = distance / lengths[i];
      return [points[i][0] + (points[i + 1][0] - points[i][0]) * t, points[i][1] + (points[i + 1][1] - points[i][1]) * t];
    }
    distance -= lengths[i];
  }
}
const conversation = [
  [[-105, -82], [105, -82], [105, 44], [-30, 44], [-78, 85], [-66, 44], [-105, 44], [-105, -82]],
  [[-73, -43], [68, -43]], [[-73, -12], [45, -12]], [[-73, 18], [19, 18]],
];
const requirement = [
  [[-91, -28], [91, -28], [91, 28], [-91, 28], [-91, -28]],
  [[-71, -1], [-61, 9], [-43, -10]], [[-25, -7], [66, -7]], [[-25, 9], [42, 9]],
];
const core = Array.from({ length: CORE_COUNT }, (_, i) => {
  const path = i % 4;
  const fraction = Math.floor(i / 4) / (CORE_COUNT / 4 - 1);
  const from = samplePolyline(conversation[path], fraction);
  const card = i % 3;
  const to = samplePolyline(requirement[path], ((Math.floor(i / 12) * 7) % 35) / 34);
  return { from, to: [to[0], to[1] + (card - 1) * 78], card };
});
const ease = t => t * t * (3 - 2 * t);

export default function CoverParticles() {
  const root = useRef(null);
  const dots = useRef([]);
  const labels = useRef(null);
  const clock = useRef(0);
  const frame = useRef(0);
  const enabled = useContext(AnimationContext);
  const visible = useInView(root, { amount: .15 });
  const [awake, setAwake] = useState(!document.hidden);
  const active = enabled && visible && awake;

  useEffect(() => {
    const update = () => setAwake(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  function paint(time) {
    const phase = time % 8;
    const blend = phase < 1.2 ? 0 : phase < 2.7 ? ease((phase - 1.2) / 1.5) : phase < 5.5 ? 1 : phase < 7 ? 1 - ease((phase - 5.5) / 1.5) : 0;
    const turn = time * .27;
    const cos = Math.cos(turn), sin = Math.sin(turn);
    shell.forEach((p, i) => {
      const x = p.x * cos + p.z * sin;
      const z = p.z * cos - p.x * sin;
      const ripple = 1 + .027 * Math.sin(p.y * 9 + time * .7);
      const perspective = 1 + z * .12;
      const el = dots.current[i];
      if (!el) return;
      el.setAttribute('cx', (325 + x * 226 * perspective * ripple).toFixed(2));
      el.setAttribute('cy', (274 + p.y * 218 * perspective * ripple).toFixed(2));
      el.setAttribute('opacity', (.42 + (z + 1) * .25).toFixed(2));
    });
    core.forEach((p, i) => {
      const scatter = Math.sin(blend * Math.PI);
      const x = p.from[0] * (1 - blend) + p.to[0] * blend + Math.sin(i * 1.7 + time) * scatter * 24;
      const y = p.from[1] * (1 - blend) + p.to[1] * blend + Math.cos(i * .9 + time) * scatter * 20;
      const el = dots.current[SHELL_COUNT + i];
      if (!el) return;
      el.setAttribute('cx', (325 + x).toFixed(2));
      el.setAttribute('cy', (274 + y).toFixed(2));
    });
    if (labels.current) labels.current.setAttribute('opacity', blend.toFixed(2));
  }

  // Motion supplies the frame clock; no React re-renders in the animation loop.
  // Pausing, leaving the slide or hiding the tab freezes the current composition.
  useAnimationFrame((_, delta) => {
    if (!active) return;
    const elapsed = Math.min(delta, 100);
    clock.current += elapsed / 1000;
    frame.current += elapsed;
    if (frame.current < 1000 / 30) return;
    frame.current %= 1000 / 30;
    paint(clock.current);
  });

  return <svg ref={root} className="hero-art particle-sphere" viewBox="0 0 650 570" role="img" aria-label="Esfera de partículas: una conversación se transforma en requerimientos e historias de usuario">
    <defs><radialGradient id="cover-particle-glow"><stop stopColor="#f3f7ff" stopOpacity="1"/><stop offset=".86" stopColor="#edf4ff" stopOpacity=".95"/><stop offset="1" stopColor="#edf2f8" stopOpacity="0"/></radialGradient></defs>
    <circle cx="325" cy="274" r="270" fill="url(#cover-particle-glow)"/>
    <g aria-hidden="true">
      {shell.map((p, i) => <circle key={`shell-${i}`} ref={el => { dots.current[i] = el; }} cx={325 + p.x * 226} cy={274 + p.y * 218} r={i % 7 === 0 ? 2.1 : 1.65} fill={i % 13 === 0 ? '#c77800' : '#1e3a8a'} opacity={.42 + (p.z + 1) * .25}/>)}
      {core.map((p, i) => <circle key={`core-${i}`} ref={el => { dots.current[SHELL_COUNT + i] = el; }} cx={325 + p.from[0]} cy={274 + p.from[1]} r="1.8" fill={i % 4 === 1 ? '#d97706' : '#1e3a8a'}/>)}
      <g ref={labels} opacity="0" fill="#1e3a8a" fontSize="12" fontWeight="700" letterSpacing="1.5">
        {['RF', 'RNF', 'HU'].map((label, i) => <g key={label}><path d={`M430 ${196 + i * 78}h22`} stroke="#93b4e8"/><text x="462" y={200 + i * 78}>{label}</text></g>)}
      </g>
    </g>
    <g className="particle-legend" fill="#536984" fontSize="12" letterSpacing="1">
      <text x="170" y="538" textAnchor="middle">CONVERSACIÓN</text>
      <path d="M241 534h35m-5-4 5 4-5 4" fill="none" stroke="#8ba7cf"/>
      <text x="325" y="538" textAnchor="middle">RF / RNF</text>
      <path d="M375 534h35m-5-4 5 4-5 4" fill="none" stroke="#8ba7cf"/>
      <text x="472" y="538" textAnchor="middle">HISTORIAS</text>
    </g>
  </svg>;
}
