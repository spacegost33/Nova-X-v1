import React from 'react';
export default function Atmosphere({variant='space'}:{variant?:'space'|'chrome'|'auth'|'command'}){
 const auth=variant==='auth',command=variant==='command';
 const background=command?'radial-gradient(ellipse at 28% 40%,#2329bb8c,transparent 50%),radial-gradient(ellipse at 89% 9%,#2938d16b,transparent 43%),radial-gradient(ellipse at 50% 100%,#087f9d32,transparent 60%),#05060b':auth?'radial-gradient(ellipse at 0% 55%,#00485275,transparent 45%),radial-gradient(ellipse at 100% 52%,#67074965,transparent 45%),#04050b':variant==='space'?'#050505':'radial-gradient(ellipse at 85% 25%,#42219570,transparent 55%),#05060c';
 const points=Array.from({length:68},(_,i)=>({x:(i*137.508)%1000,y:(i*173.17+90)%700}));
 return <div aria-hidden="true" style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none',background}}>
 <style>{`@keyframes nx5beam{50%{opacity:.55;transform:rotate(-28deg) translateX(45px)}} @keyframes nx5star{50%{opacity:.25}} @media(prefers-reduced-motion:reduce){.nx5-beam,.nx5-star{animation:none!important}}`}</style>
 {command&&<div className="nx5-beam" style={{position:'absolute',width:'125%',height:'19%',left:'-15%',top:'22%',transform:'rotate(-34deg)',background:'linear-gradient(180deg,transparent,#2835e84d,#515aff80,transparent)',filter:'blur(20px)',animation:'nx5beam 14s ease-in-out infinite'}}/>}
 {(auth||variant==='space')&&<svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{position:'absolute',inset:0}}>{auth&&points.map((a,i)=>points.slice(i+1).filter(b=>Math.hypot(a.x-b.x,a.y-b.y)<67).map((b,j)=><line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#1de7ff" strokeWidth=".65" opacity=".12"/>))}{points.map((a,i)=><circle className="nx5-star" key={i} cx={a.x} cy={a.y} r={auth?i%4===0?2.2:1.2:i%8===0?1.1:.55} fill={auth?'#64f9ff':'#fff'} opacity={auth ? .55 : .36} style={{animation:`nx5star ${4+i%5}s ease-in-out ${i%7}s infinite`}}/>)}</svg>}
 </div>
}
