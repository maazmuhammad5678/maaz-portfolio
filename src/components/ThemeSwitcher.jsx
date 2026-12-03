import {useEffect,useState} from 'react';import {Palette} from 'lucide-react';
const themes=[['midnight','Midnight','#FFB83F'],['ocean','Ocean','#22D3EE'],['forest','Forest','#4ADE80'],['rose','Rose','#F472B6'],['light','Light','#D97706']];
export default function ThemeSwitcher(){const [o,setO]=useState(false);
const [t,setT]=useState(()=>{try{return localStorage.getItem('theme')||'midnight'}catch{return 'midnight'}});
useEffect(()=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}dispatchEvent(new Event('themechange'))},[t]);
useEffect(()=>{if(!o)return;const k=e=>e.key==='Escape'&&setO(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[o]);
return(<div className="relative ml-auto mr-2 md:ml-0 md:mr-0"><button aria-label="Change theme" aria-expanded={o} onClick={()=>setO(!o)} className="p-2 rounded-lg text-mute hover:text-acc hover:bg-bg2"><Palette size={20}/></button>
{o&&<><div className="fixed inset-0" onClick={()=>setO(false)}/><ul role="menu" className="absolute right-0 mt-2 w-40 bg-card border border-line rounded-xl p-1 shadow-xl">{themes.map(([id,l,c])=><li key={id}><button role="menuitem" onClick={()=>{setT(id);setO(false)}} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-bg2 ${t===id?'text-acc':'text-ink'}`}><span className="w-4 h-4 rounded-full border border-line" style={{background:c}}/>{l}</button></li>)}</ul></>}</div>)}
