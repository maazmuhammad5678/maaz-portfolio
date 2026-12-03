import Section from './Section';import {experience} from '../data/experience';
export default function Experience(){return(<Section id="experience" alt eyebrow="04 / experience" title="Professional experience.">
<ol className="relative border-l border-line ml-2 space-y-10">{experience.map(e=><li key={e.org} className="pl-8 relative"><span className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-acc"/>
<p className="font-mono text-xs text-acc2">{e.date}</p><h3 className="text-lg font-bold">{e.role} · {e.org}</h3>
{e.points.length>0&&<ul className="mt-3 space-y-1 text-mute text-sm list-disc pl-5">{e.points.map(x=><li key={x}>{x}</li>)}</ul>}{e.proofs&&<div className="mt-4 flex flex-wrap gap-3">{e.proofs.map(p=><a key={p.image} href={p.image} target="_blank" rel="noreferrer" className="btn btn-s !py-2 text-sm">View {p.label}</a>)}</div>}</li>)}</ol></Section>)}
