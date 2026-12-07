const Line = ({ x1, y1, x2, y2, dashed = false }) => <path className={dashed ? 'card-trace card-trace-dashed' : 'card-trace'} d={`M${x1} ${y1}L${x2} ${y2}`} />;
const Node = ({ x, y, r = 5, accent = false }) => <circle cx={x} cy={y} r={r} className={accent ? 'card-node card-node-accent' : 'card-node'} />;
const Label = ({ x, y, children }) => <text x={x} y={y} className="card-visual-label">{children}</text>;

export default function CardVisual({ kind, className = '' }) {
  let art;
  switch (kind) {
    case 'reference':
    case 'question':
      art = <><path className="card-ghost" d="M27 26h65v22H27zM43 59h83v21H43zM123 17h51v21h-51z" /><path className="card-trace card-trace-dashed" d="M91 37l87 12M124 70l54-21M173 28l12 20" /><Node x={48} y={37} /><Node x={82} y={70} /><Node x={145} y={28} /><circle className="card-halo" cx="189" cy="51" r="23" /><Label x={181} y={61}>?</Label></>;
      break;
    case 'analysis':
    case 'rf':
      art = <><rect className="card-panel" x="17" y="24" width="64" height="53" rx="7" /><path className="card-ink" d="M28 39h38M28 49h30M28 59h35" /><Line x1={81} y1={50} x2={125} y2={50} dashed /><Line x1={125} y1={50} x2={147} y2={25} /><Line x1={125} y1={50} x2={147} y2={50} /><Line x1={125} y1={50} x2={147} y2={75} /><Node x={125} y={50} accent />{['RF', 'RNF', 'HU'].map((t, i) => <g key={t}><rect className="card-chip" x="148" y={12 + i * 26} width="59" height="21" rx="6" /><Label x={159} y={27 + i * 26}>{t}</Label></g>)}</>;
      break;
    case 'design':
      art = <><rect className="card-panel" x="17" y="25" width="68" height="51" rx="7" /><path className="card-ink" d="M29 40h44M29 51h28M29 62h37" /><Line x1={85} y1={51} x2={120} y2={51} dashed /><rect className="card-chip" x="121" y="16" width="47" height="29" rx="7" /><rect className="card-chip" x="121" y="57" width="47" height="29" rx="7" /><Line x1={144} y1={45} x2={144} y2={57} /><Line x1={168} y1={30} x2={193} y2={30} /><Line x1={168} y1={72} x2={193} y2={72} /><Node x={197} y={30} accent /><Node x={197} y={72} accent /></>;
      break;
    case 'build':
      art = <><rect className="card-panel" x="18" y="17" width="104" height="69" rx="8" /><path className="card-ink" d="M18 32h104M36 48l-9 8 9 8m35-16 9 8-9 8m-16-19-8 23" /><Node x={31} y={25} accent /><Node x={42} y={25} /><Line x1={124} y1={52} x2={151} y2={52} dashed /><rect className="card-chip" x="153" y="22" width="51" height="24" rx="6" /><rect className="card-chip" x="153" y="58" width="51" height="24" rx="6" /><path className="card-ink" d="M164 34h28m-28 36h28" /><Node x={179} y={52} accent /></>;
      break;
    case 'goal':
    case 'trace':
      art = <><rect className="card-panel" x="19" y="22" width="58" height="55" rx="7" /><path className="card-ink" d="M29 37h36M29 49h31M29 61h37" /><path className="card-trace card-trace-dashed" d="M77 51h52l25-20M129 51l25 20" /><Node x={129} y={51} accent /><rect className="card-chip" x="154" y="15" width="47" height="31" rx="7" /><rect className="card-chip" x="154" y="55" width="47" height="31" rx="7" /><path className="card-check" d="m168 30 6 6 13-14m-19 49 6 6 13-14" /></>;
      break;
    case 'text':
      art = <><rect className="card-panel" x="63" y="9" width="99" height="80" rx="8" /><path className="card-ink" d="M78 28h69M78 41h61M78 54h69M78 67h42" /><Node x={46} y={28} accent /><Node x={178} y={64} /><Line x1={50} y1={29} x2={63} y2={29} dashed /><Line x1={162} y1={64} x2={174} y2={64} dashed /></>;
      break;
    case 'human':
      art = <><circle className="card-panel" cx="94" cy="33" r="15" /><path className="card-ink" d="M63 78c3-23 17-29 31-29s28 6 31 29" /><circle className="card-halo" cx="161" cy="58" r="25" /><path className="card-check" d="m149 58 8 8 18-20" /><Node x={48} y={41} /><Node x={202} y={35} accent /><Line x1={125} y1={62} x2={136} y2={62} dashed /></>;
      break;
    case 'export':
      art = <><rect className="card-panel" x="20" y="27" width="57" height="48" rx="7" /><path className="card-ink" d="M31 42h35M31 54h25" /><Line x1={78} y1={51} x2={126} y2={51} dashed /><Node x={128} y={51} accent /><Line x1={130} y1={51} x2={162} y2={29} /><Line x1={130} y1={51} x2={162} y2={74} /><rect className="card-chip" x="164" y="15" width="42" height="29" rx="7" /><rect className="card-chip" x="164" y="59" width="42" height="29" rx="7" /><Label x={178} y={35}>J</Label><Label x={178} y={79}>T</Label></>;
      break;
    case 'boundary':
      art = <><rect className="card-boundary" x="42" y="14" width="148" height="71" rx="12" /><path className="card-trace card-trace-dashed" d="M24 50h48M159 50h48" /><Node x={80} y={50} /><path className="card-check" d="m104 49 9 9 19-23" /><path className="card-ink" d="M159 38v24" /><Node x={205} y={50} accent /></>;
      break;
    case 'rnf':
    case 'test':
      art = <><circle className="card-halo" cx="112" cy="50" r="37" /><circle className="card-ring" cx="112" cy="50" r="28" /><path className="card-check" d="m98 49 10 10 20-23" /><path className="card-trace card-trace-dashed" d="M17 66h52M153 50h57" /><Node x={55} y={66} /><Node x={185} y={50} accent /><Node x={204} y={50} /></>;
      break;
    case 'hu':
      art = <><rect className="card-ghost" x="46" y="12" width="112" height="59" rx="7" /><rect className="card-chip" x="60" y="24" width="112" height="59" rx="7" /><rect className="card-panel" x="74" y="35" width="112" height="59" rx="7" /><path className="card-ink" d="M88 51h72M88 64h54M88 77h63" /><Node x={182} y={51} accent /></>;
      break;
    default:
      art = null;
  }
  return <svg className={`card-visual ${className}`} viewBox="0 0 240 100" aria-hidden="true" focusable="false"><path className="card-grid" d="M0 25H240M0 50H240M0 75H240M40 0V100M80 0V100M120 0V100M160 0V100M200 0V100" />{art}</svg>;
}
