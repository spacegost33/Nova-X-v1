import React from 'react';
export default function GlowFill({from,to}:{from:string;to:string}){return <div aria-hidden="true" style={{position:'absolute',inset:0,borderRadius:'inherit',pointerEvents:'none',background:`linear-gradient(105deg,${from},${to})`}}/>}
