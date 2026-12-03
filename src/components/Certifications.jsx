import Section from './Section';import {certifications} from '../data/certifications';
export default function Certifications(){return(<Section id="certifications" eyebrow="07 / certifications" title="Certifications.">
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{certifications.map(c=><div key={c.title} className="card !p-4 flex flex-col">
{c.image&&<a href={c.image} target="_blank" rel="noreferrer" aria-label={`Open ${c.title} certificate`}><img src={c.image} loading="lazy" alt={`${c.issuer} certificate of accomplishment: ${c.title}`} className="rounded-lg border border-line w-full"/></a>}
<h3 className="font-semibold mt-4">{c.title}</h3><p className="text-sm text-mute">{c.issuer} · {c.date}</p>{c.url&&<a className="text-acc2 text-sm underline mt-1" href={c.url} target="_blank" rel="noreferrer">Verify</a>}</div>)}</div></Section>)}
