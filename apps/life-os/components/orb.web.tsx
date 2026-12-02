import React from 'react';
// CSS 3D geometry: a rotating torus constructed from circles in 3D space.
export default function Orb({size=190,variant='chrome'}:{size?:number;variant?:'chrome'|'space'}){
 const space=variant==='space';
 return <div aria-hidden="true" className="nx-orb" style={{width:size,height:size,position:'relative',flexShrink:0,maxWidth:'100%',perspective:size*3,overflow:'hidden'}}>
 <style>{`@keyframes nxTorusV4{0%{transform:rotateX(59deg) rotateZ(-22deg) rotateY(0deg)}100%{transform:rotateX(59deg) rotateZ(-22deg) rotateY(360deg)}} @keyframes nxOrbitV4{to{transform:rotate(360deg)}} @keyframes nxFloatV4{50%{transform:translateY(-7px)}} @media(prefers-reduced-motion:reduce){.nx-orb *{animation:none!important}}`}</style>
 <div style={{position:'absolute',inset:'5%',borderRadius:'50%',background:space?'radial-gradient(ellipse,#4832b67a 0%,#10386b35 43%,transparent 70%)':'radial-gradient(ellipse,#6689ab45 0%,#5b3db044 40%,transparent 70%)'}}/>
 <div style={{position:'absolute',inset:'17%',border:'1px solid #7087b94f',borderRadius:'50%',transform:'rotate(-18deg) scaleY(.62)',boxShadow:'0 0 24px #82dfff24'}}/>
 <div style={{position:'absolute',inset:'12%',borderRadius:'50%',border:'1px dashed #7dbbdd55',animation:'nxOrbitV4 30s linear infinite'}}><div style={{position:'absolute',top:'8%',left:'20%',width:7,height:7,borderRadius:'50%',background:'#baf6ff',boxShadow:'0 0 14px #7ce7ff'}}/></div>
 <div style={{position:'absolute',inset:'30%',borderRadius:'50%',background:space?'radial-gradient(circle at 32% 24%,#fff 0%,#c3c5ff 9%,#746bda 25%,#283472 48%,#0c1328 70%,#4779a1 91%)':'radial-gradient(circle at 30% 20%,#fff 0%,#cedfeb 13%,#7389a9 28%,#1c2738 46%,#110f20 66%,#a2b9d2 85%,#f0f3ff 94%)',boxShadow:'inset -7px -12px 25px #0008, 0 0 30px #9387ed66',animation:'nxFloatV4 6s ease-in-out infinite'}}/>
 <div style={{position:'absolute',inset:'0%',transformStyle:'preserve-3d',animation:'nxTorusV4 22s linear infinite'}}>
 {Array.from({length:32},(_,i)=>{const a=i*360/32;const light=Math.round(55+36*Math.cos(i/32*Math.PI*4));return <div key={i} style={{position:'absolute',left:'40%',top:'40%',width:'20%',height:'20%',borderRadius:'50%',boxSizing:'border-box',border:`${Math.max(1,size/145)}px solid hsl(${i%5===0?188:225} 48% ${light}%)`,boxShadow:'0 0 5px #a6cfff55',transform:`rotateY(${a}deg) translateZ(${size*.31}px)`}}/>})}
 </div>
 <div style={{position:'absolute',inset:'7%',border:'1px solid #93b8d12e',borderRadius:'50%',transform:'rotate(31deg) scaleY(.34)',pointerEvents:'none'}}/>
 </div>
}
