import {createContext,useContext,useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {AnimatePresence,motion} from 'motion/react';
import CardVisual from './CardVisual';
import {AnimationContext,Icon} from './graphics';

const SpotlightContext=createContext(null);
const reveal={duration:.48,ease:[0,.71,.2,1.01]};

export function useCardSpotlight(){return useContext(SpotlightContext)}

export function CardSpotlightProvider({children}){
  const [selected,setSelected]=useState(null);
  const animated=useContext(AnimationContext);
  const closeRef=useRef(null);
  useEffect(()=>{
    if(!selected)return;
    closeRef.current?.focus();
    const onKey=e=>{if(['Escape','ArrowRight','ArrowLeft','PageDown','PageUp','Home','End',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(e.key==='Escape')setSelected(null)}};
    window.addEventListener('keydown',onKey,true);
    return()=>window.removeEventListener('keydown',onKey,true);
  },[selected]);
  useEffect(()=>{const onRoute=()=>setSelected(null);window.addEventListener('hashchange',onRoute);return()=>window.removeEventListener('hashchange',onRoute)},[]);
  const open=details=>setSelected(details);
  return <SpotlightContext.Provider value={open}>{children}{createPortal(<AnimatePresence>{selected&&<motion.div className={`card-overlay ${animated?'':'motion-off'}`} role="presentation" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:animated?.22:0}} onClick={()=>setSelected(null)}><motion.div key={selected.title} className="card-spotlight" role="dialog" aria-modal="true" aria-label={selected.title} initial={{opacity:0,scale:animated?.86:1,y:animated?24:0}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:animated?.94:1,y:animated?12:0}} transition={animated?reveal:{duration:0}} onClick={e=>e.stopPropagation()}><div className="card-spotlight-head"><span className="eyebrow">{selected.kicker||'EXPLORAR'}</span><button ref={closeRef} aria-label="Cerrar detalle" onClick={()=>setSelected(null)}><Icon name="close" size={20}/></button></div><div className="card-spotlight-content"><div className="card-spotlight-art"><CardVisual kind={selected.kind}/></div><div className="card-spotlight-copy"><h2>{selected.title}</h2><p>{selected.body}</p>{selected.points&&<ul>{selected.points.map(point=><li key={point}>{point}</li>)}</ul>}</div></div><div className="card-spotlight-actions">{selected.action&&<button className="primary-button" onClick={()=>{setSelected(null);selected.action()}}>{selected.actionLabel||'Ir a la sección'} <Icon name="play" size={16}/></button>}{selected.onNext&&<button className="primary-button" onClick={selected.onNext}>Siguiente paso <Icon name="play" size={16}/></button>}</div></motion.div></motion.div>}</AnimatePresence>,document.body)}</SpotlightContext.Provider>
}
