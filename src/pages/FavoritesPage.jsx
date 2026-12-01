import {useState} from 'react';
import {motion} from 'framer-motion';
import {Heart,Scale,ShoppingBag} from 'lucide-react';
import {animals} from '../data/animals';
import {useApp} from '../context/AppContext';
import AnimalCard from '../components/AnimalCard';
import Bar from '../components/Bar';
export default function FavoritesPage(){
 const {t,lang,favs,addCart,go,ageText}=useApp();const [sel,setSel]=useState([]);
 const list=favs.map(id=>animals.find(a=>a.id===id)).filter(Boolean);
 const pick=id=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):s.length>=2?[s[1],id]:[...s,id]);
 const cmp=sel.map(id=>list.find(a=>a.id===id)).filter(Boolean);
 if(!list.length)return <div className="text-center py-24"><motion.div animate={{y:[0,-14,0],scale:[1,1.1,1]}} transition={{duration:2.2,repeat:Infinity}} className="inline-block"><Heart size={90} className="text-rose-400 fill-rose-400/30"/></motion.div>
  <h2 className="text-3xl font-extrabold mt-4">{t('fav_empty_t')}</h2><p className="opacity-70 mt-2">{t('fav_empty')}</p><button onClick={()=>go('catalog')} className="btn-primary mt-6">{t('to_catalog')}</button></div>;
 const rows=[['weight',a=>`${a.weight} ${t('kg')}`],['age_f',a=>ageText(a.age)],['about',a=>a.character.map(c=>t('tr_'+c)).join(', ')],['activity',a=><Bar v={a.activity} label=""/>],['care_lvl',a=><Bar v={a.care*20} label="" color="from-emerald-400 to-emerald-600"/>]];
 return <div className="space-y-8">
  <div className="flex flex-wrap justify-between gap-3 items-center"><h1 className="text-4xl font-extrabold">{t('fav_t')}</h1><button onClick={()=>{list.forEach(a=>addCart('a'+a.id));go('cart')}} className="btn-primary"><ShoppingBag size={16}/>{t('move_all')}</button></div>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{list.map((a,i)=><div key={a.id} className="space-y-2"><AnimalCard a={a} i={i}/><button onClick={()=>pick(a.id)} className={`btn w-full ${sel.includes(a.id)?'bg-emerald-500 text-white':'btn-ghost'}`}><Scale size={16}/>{t('compare')}</button></div>)}</div>
  {cmp.length===2?<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="card p-6 overflow-x-auto"><table className="w-full text-sm"><thead><tr><th/>{cmp.map(a=><th key={a.id} className="p-3 text-xl font-extrabold">{a.name[lang]}</th>)}</tr></thead>
   <tbody>{rows.map(([k,fn])=><tr key={k} className="border-t border-stone-200 dark:border-white/10"><td className="p-3 font-semibold">{t(k)}</td>{cmp.map(a=><td key={a.id} className="p-3 text-center">{fn(a)}</td>)}</tr>)}</tbody></table></motion.div>:<p className="text-center text-sm opacity-60">{t('cmp_hint')}</p>}</div>}
