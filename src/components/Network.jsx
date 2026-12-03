import {useEffect,useRef} from 'react';
export default function Network(){const r=useRef();useEffect(()=>{const c=r.current,x=c.getContext('2d');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
let w,h,id,P=[],rgb='98 199 232';const col=()=>{rgb=getComputedStyle(document.documentElement).getPropertyValue('--acc2').trim().replace(/ /g,',')};col();addEventListener('themechange',col);const init=()=>{w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.min(45,w/28|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}))};
const t=()=>{x.clearRect(0,0,w,h);P.forEach((p,i)=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;x.fillStyle=`rgba(${rgb},.5)`;x.fillRect(p.x,p.y,2,2);
for(let j=i+1;j<P.length;j++){const d=Math.hypot(p.x-P[j].x,p.y-P[j].y);if(d<130){x.strokeStyle=`rgba(${rgb},${.14*(1-d/130)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(P[j].x,P[j].y);x.stroke()}}});id=requestAnimationFrame(t)};
init();t();addEventListener('resize',init);return()=>{cancelAnimationFrame(id);removeEventListener('resize',init);removeEventListener('themechange',col)}},[]);
return <canvas ref={r} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none opacity-60"/>}
