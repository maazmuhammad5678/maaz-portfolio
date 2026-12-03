import Section from './Section';import {personal as p} from '../data/personalInfo';
const info=[['Role','Backend Developer'],['University','NUML, Islamabad'],['Focus','APIs, Authentication & Databases'],['Programming','JavaScript, Java, C++, SQL'],['Spoken Languages','English (Conversational), Urdu (Native)']];
export default function About(){return(<Section id="about" eyebrow="01 / about" title="Building the part of software you don't see.">
<div className="grid lg:grid-cols-2 gap-10"><div className="space-y-4 text-mute">{p.about.map(t=><p key={t}>{t}</p>)}</div>
<div><div className="grid sm:grid-cols-2 gap-4">{info.map(([k,v])=><div key={k} className="card !p-4"><p className="font-mono text-xs text-acc">{k}</p><p className="mt-1 font-semibold">{v}</p></div>)}</div>
<h3 className="mt-8 font-semibold">Currently Learning</h3><div className="mt-3 flex flex-wrap gap-2">{p.learning.map(l=><span key={l} className="badge">{l}</span>)}</div></div></div></Section>)}
