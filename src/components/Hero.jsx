import {motion} from 'framer-motion';import {Github,Linkedin,Mail} from 'lucide-react';import TypedText from './TypedText';import {personal as p} from '../data/personalInfo';
export default function Hero(){return(
<section id="home" className="relative min-h-screen flex items-center pt-24 pb-12"><div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
<motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
<span className="inline-flex items-center gap-2 text-sm border border-line rounded-full px-3 py-1 bg-bg2 text-mute"><span className="w-2 h-2 rounded-full bg-green-400"/>Open to Collaboration</span>
<h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1]">Hello, I'm Maaz.<br/>I build backends<br/><span className="text-acc">that hold up.</span></h1>
<p className="mt-4 font-mono text-acc2 h-6"><TypedText words={['Backend Developer','Computer Science Student','Node.js · Express · MongoDB']}/></p>
<p className="mt-4 text-mute max-w-xl">I design and develop REST APIs and server-side systems using Node.js, Express.js, and MongoDB, with a focus on clean architecture, secure authentication, and reliable applications.</p>
<div className="mt-8 flex flex-wrap gap-3"><a href="#projects" className="btn btn-p">View My Work</a><a href="#contact" className="btn btn-s">Contact Me</a></div>
<div className="mt-8 flex gap-4 text-mute"><a aria-label="GitHub" href={p.github} target="_blank" rel="noreferrer" className="hover:text-acc"><Github/></a><a aria-label="LinkedIn" href={p.linkedin} target="_blank" rel="noreferrer" className="hover:text-acc"><Linkedin/></a>{p.email&&<a aria-label="Email" href={'mailto:'+p.email} className="hover:text-acc"><Mail/></a>}</div></motion.div>
<div className="flex flex-col items-center gap-6">
<motion.div animate={{y:[0,-8,0]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}} className="w-44 h-44 sm:w-56 sm:h-56 rounded-3xl border-2 border-acc/60 p-1.5 bg-bg2 overflow-hidden">{p.photo?<img src={p.photo} alt="Portrait of Muhammad Maaz Bin Aamir" className="w-full h-full object-cover rounded-2xl"/>:<div className="w-full h-full rounded-2xl grid place-items-center text-6xl font-extrabold text-acc/80 bg-card">M</div>}</motion.div>
<pre className="w-full max-w-sm bg-card border border-line rounded-xl p-4 font-mono text-xs sm:text-sm overflow-x-auto"><code><span className="text-acc2">GET</span> /maaz{'\n'}<span className="text-green-400">200 OK</span>{'\n\n'}{`{
  "role": "Backend Developer",
  "stack": ["Node.js","Express","MongoDB"],
  "studying": "BSCS, NUML",
  "builds": "APIs"
}`}</code></pre></div></div></section>)}
