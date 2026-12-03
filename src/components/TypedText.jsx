import {useEffect,useState} from 'react';
export default function TypedText({words}){const [i,setI]=useState(0),[n,setN]=useState(0),[del,setDel]=useState(false);
useEffect(()=>{const w=words[i];let d=del?35:70;if(!del&&n===w.length)d=1600;if(del&&n===0)d=300;
const id=setTimeout(()=>{if(!del&&n===w.length)setDel(true);else if(del&&n===0){setDel(false);setI((i+1)%words.length)}else setN(n+(del?-1:1))},d);return()=>clearTimeout(id)},[n,del,i]);
return <span aria-label={words.join(', ')}><span aria-hidden="true">{words[i].slice(0,n)}</span><span className="cursor text-acc" aria-hidden="true">|</span></span>}
