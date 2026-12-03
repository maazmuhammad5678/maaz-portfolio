import {useState} from 'react';import {Menu,X} from 'lucide-react';import ThemeSwitcher from './ThemeSwitcher';
const links=['home','about','skills','projects','experience','contact'];
export default function Navbar({active}){const [o,setO]=useState(false);return(
<header className="fixed top-0 inset-x-0 z-50 bg-bg/70 backdrop-blur border-b border-line"><nav aria-label="Primary" className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
<a href="#home" className="font-extrabold text-xl">Maaz<span className="text-acc">.</span></a>
<ul className="hidden md:flex items-center gap-7">{links.map(l=><li key={l}><a href={'#'+l} aria-current={active===l?'page':undefined} className={`capitalize text-sm transition ${active===l?'text-acc':'text-mute hover:text-ink'}`}>{l}</a></li>)}
<li><a href="#contact" className="btn btn-p !py-2">Let's Talk</a></li></ul>
<ThemeSwitcher/><button className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={o} onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></nav>
{o&&<ul className="md:hidden bg-bg2 border-t border-line px-5 py-4 space-y-3">{links.map(l=><li key={l}><a onClick={()=>setO(false)} href={'#'+l} className="capitalize block text-mute">{l}</a></li>)}<li><a onClick={()=>setO(false)} href="#contact" className="btn btn-p">Let's Talk</a></li></ul>}</header>)}
