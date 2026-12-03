import {useEffect} from 'react';
export default function useReveal(){useEffect(()=>{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const scan=()=>document.querySelectorAll('.card:not([data-r])').forEach(el=>{el.dataset.r='1';el.classList.add('reveal');el.style.setProperty('--d',(Array.prototype.indexOf.call(el.parentNode.children,el)%6)*90+'ms');io.observe(el)});
scan();const mo=new MutationObserver(scan);mo.observe(document.getElementById('root'),{childList:true,subtree:true});
return()=>{io.disconnect();mo.disconnect()}},[])}
