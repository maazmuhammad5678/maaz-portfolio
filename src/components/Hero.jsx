import {motion} from 'framer-motion';import {Github,Linkedin,Mail} from 'lucide-react';import TypedText from './TypedText';import ApiCard from './ApiCard';import {personal as p} from '../data/personalInfo';
export default function Hero(){return(
<section id="home" className="relative min-h-screen flex items-center pt-24 pb-12"><div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
<motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
<span className="inline-flex items-center gap-2 text-sm border border-line rounded-full px-3 py-1 bg-bg2 text-mute"><span className="w-2 h-2 rounded-full bg-green-400"/>Open to Collaboration</span>
<h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1]">Hello, I'm Maaz.<br/>I build backends<br/><span className="text-acc">that hold up.</span></h1>
<p className="mt-4 font-mono text-acc2 h-6"><TypedText words={['Backend Developer','Computer Science Student','Node.js · Express · MongoDB']}/></p>
<p className="mt-4 text-mute max-w-xl">I design and develop REST APIs and server-side systems using Node.js, Express.js, and MongoDB, with a focus on clean architecture, secure authentication, and reliable applications.</p>
<div className="mt-8 flex flex-wrap gap-3"><a href="#projects" className="btn btn-p">View My Work</a><a href="#contact" className="btn btn-s">Contact Me</a></div>
<div className="mt-8 flex gap-4 text-mute"><a aria-label="GitHub" href={p.github} target="_blank" rel="noreferrer" className="hover:text-acc"><Github/></a><a aria-label="LinkedIn" href={p.linkedin} target="_blank" rel="noreferrer" className="hover:text-acc"><Linkedin/></a>{p.email&&<a aria-label="Email" href={'mailto:'+p.email} className="hover:text-acc"><Mail/></a>}</div></motion.div>
<motion.div animate={{y:[0,-8,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}} className="relative mx-auto w-64 sm:w-80 mb-24 sm:mb-20 lg:mt-6">
<div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-3xl border-2 border-acc/70"/>
<div className="relative aspect-square rounded-3xl overflow-hidden bg-bg2 border border-line">{p.photo?<img src={p.photo} alt="Portrait of Muhammad Maaz Bin Aamir" className="w-full h-full object-cover"/>:<div className="w-full h-full grid place-items-center text-6xl font-extrabold text-acc/80 bg-card">M</div>}</div>
<div className="absolute -bottom-20 sm:-bottom-16 -left-3 sm:-left-14 w-[96%] sm:w-[90%]"><ApiCard/></div></motion.div></div></section>)}
