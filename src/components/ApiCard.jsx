import {useEffect,useState} from 'react';
const CODE=`{
  "role": "Backend Developer",
  "stack": ["Node.js", "Express", "MongoDB"],
  "studying": "BSCS, NUML",
  "builds": "APIs"
}`;
export default function ApiCard(){const [n,setN]=useState(0);
useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){setN(CODE.length);return}
let id;const st=setTimeout(()=>{id=setInterval(()=>setN(c=>{if(c>=CODE.length){clearInterval(id);return c}return c+1}),32)},700);return()=>{clearTimeout(st);clearInterval(id)}},[]);
const parts=CODE.slice(0,n).split(/("[^"]*"?)/);
return(<div className="relative z-10 w-full bg-card border border-line rounded-2xl p-5 shadow-2xl font-mono text-xs sm:text-sm">
<div className="flex justify-between text-mute mb-3"><span>GET /maaz</span><span className="text-acc2">200 OK</span></div>
<p className="sr-only">{CODE}</p>
<pre aria-hidden="true" className="whitespace-pre-wrap break-words text-mute">{parts.map((s,i)=>i%2?<span key={i} className="text-acc">{s}</span>:s)}<span className="cursor inline-block w-2 h-4 align-middle bg-mute/70 ml-0.5"/></pre></div>)}
