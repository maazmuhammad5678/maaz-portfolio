import Section from './Section';import {Github,ExternalLink} from 'lucide-react';import {projects} from '../data/projects';
export default function Projects(){return(<Section id="projects" eyebrow="03 / projects" title="Featured projects.">
<div className="grid lg:grid-cols-2 gap-6">{projects.map(p=><article key={p.title} className="card flex flex-col">
<h3 className="text-xl font-bold">{p.title}</h3><p className="mt-2 text-mute text-sm">{p.desc}</p>
{p.tech.length>0&&<div className="mt-4 flex flex-wrap gap-2">{p.tech.map(t=><span key={t} className="badge">{t}</span>)}</div>}
{p.features.length>0?<ul className="mt-4 grid sm:grid-cols-2 gap-x-4 gap-y-1 text-sm text-mute">{p.features.map(f=><li key={f}><span className="text-acc">›</span> {f}</li>)}</ul>:<p className="mt-4 text-sm text-mute italic">Details coming soon.</p>}
<div className="pt-6 mt-auto flex flex-wrap gap-3">{p.github&&<a className="btn btn-s !py-2 text-sm" href={p.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>}{p.live&&<a className="btn btn-p !py-2 text-sm" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/>Live API</a>}</div></article>)}</div></Section>)}
