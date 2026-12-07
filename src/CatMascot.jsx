import {useContext,useId} from 'react';
import {motion} from 'motion/react';
import {AnimationContext} from './graphics';

export default function CatMascot({className=''}){
  const animated=useContext(AnimationContext);
  const clipId=useId().replace(/:/g,'');
  return <svg className={`cat-mascot ${className}`} viewBox="0 0 128 100" role="img" aria-label="Gatito blanco con una mancha negra en el lado izquierdo de su cabeza y la cola negra en movimiento">
    <defs><clipPath id={clipId}><path d="M20 46 21 15 36 27Q52 21 68 26L86 14 88 48Q88 77 55 79Q21 78 20 46Z"/></clipPath></defs>
    <motion.path d="M80 78Q105 72 110 53Q114 38 103 35" fill="none" stroke="#202938" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" animate={animated?{rotate:[-12,15,-12]}:{rotate:0}} transition={{duration:1.7,repeat:Infinity,ease:'easeInOut'}} style={{transformOrigin:'79px 77px'}}/>
    <motion.path d="M80 78Q105 72 110 53Q114 38 103 35" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" animate={animated?{rotate:[-12,15,-12]}:{rotate:0}} transition={{duration:1.7,repeat:Infinity,ease:'easeInOut'}} style={{transformOrigin:'79px 77px'}}/>
    <ellipse cx="57" cy="82" rx="35" ry="15" fill="#f8fbff" stroke="#9db6dd" strokeWidth="2"/>
    <path d="M20 46 21 15 36 27Q52 21 68 26L86 14 88 48Q88 77 55 79Q21 78 20 46Z" fill="#fff" stroke="#9db6dd" strokeWidth="2.5" strokeLinejoin="round"/>
    <g clipPath={`url(#${clipId})`}><path d="M60 22Q73 19 86 9L96 52Q88 58 79 59Q70 55 64 57Q59 47 57 40Z" fill="#202938"/><path d="M82 13 91 5 96 32 88 43Z" fill="#202938"/></g>
    <path d="M26 32 26 22 34 31" fill="#f7d4d5"/><path d="M73 30 83 21 83 36" fill="#202938"/>
    <path d="M34 54q6 5 12 0m17 0q6 5 12-1" fill="none" stroke="#263348" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="m52 60 6 0-3 4Z" fill="#eaa1ad"/><path d="M55 65q-5 5-10 0m10 0q5 5 10 0" fill="none" stroke="#7a6574" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M37 61 19 58m19 8-20 2m56-7 18-3m-18 8 20 2" fill="none" stroke="#dbe5f2" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M32 84q4 6 12 1m26-1q5 6 13 0" fill="none" stroke="#b9c9df" strokeWidth="2" strokeLinecap="round"/>
  </svg>
}
