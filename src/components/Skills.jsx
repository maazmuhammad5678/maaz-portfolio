import Section from './Section';import {skills} from '../data/skills';
export default function Skills(){return(<Section id="skills" alt eyebrow="02 / skills" title="Tools I work with.">
<div className="grid sm:grid-cols-2 gap-5">{skills.map(s=><div key={s.title} className="card"><h3 className="font-semibold mb-4">{s.title}</h3><div className="flex flex-wrap gap-2">{s.items.map(i=><span key={i} className="badge">{i}</span>)}</div></div>)}</div></Section>)}
