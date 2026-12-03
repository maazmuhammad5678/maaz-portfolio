import {motion} from 'framer-motion';
export default function Section({id,eyebrow,title,children,alt}){return(
<section id={id} className={`py-20 md:py-28 ${alt?'bg-bg2/50':''}`}><div className="max-w-6xl mx-auto px-5">
<motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.5}}>
{eyebrow&&<p className="font-mono text-sm text-acc mb-2">{eyebrow}</p>}<h2 className="text-3xl md:text-4xl font-extrabold mb-10 max-w-2xl">{title}</h2>{children}</motion.div></div></section>)}
