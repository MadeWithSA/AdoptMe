import {useMemo,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {Search} from 'lucide-react';
import {animals} from '../data/animals';
import {useApp} from '../context/AppContext';
import AnimalCard from '../components/AnimalCard';
const GROUPS=['all','dog','cat','rodent','bird','exotic'];
const Sel=({label,v,on,opts})=><label className="text-xs font-semibold block">{label}<select value={v} onChange={on} className="inp mt-1">{opts.map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></label>;
export default function CatalogPage(){
 const {t,lang}=useApp();
 const [f,setF]=useState({q:'',g:'all',sex:'all',age:'all',vac:'all',st:'all',sort:'pop'});
 const set=k=>e=>setF(p=>({...p,[k]:e&&e.target?e.target.value:e}));
 const list=useMemo(()=>animals.filter(a=>{const s=f.q.trim().toLowerCase();
  return(!s||Object.values(a.name).join(' ').toLowerCase().includes(s)||a.breed.toLowerCase().includes(s))&&(f.g==='all'||a.group===f.g)&&(f.sex==='all'||a.gender===f.sex)
  &&(f.age==='all'||(f.age==='baby'?a.age<12:f.age==='young'?a.age>=12&&a.age<36:a.age>=36))&&(f.vac==='all'||a.vaccinated)&&(f.st==='all'||(f.st==='free')===a.isAdoptionFree)})
  .sort((x,y)=>f.sort==='age'?x.age-y.age:f.sort==='price'?x.price.usd-y.price.usd:y.pop-x.pop),[f]);
 return <div>
  <div className="card p-5 mb-8 space-y-4">
   <div className="relative"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50"/><input value={f.q} onChange={set('q')} placeholder={t('search_ph')} className="inp !pl-11"/></div>
   <div className="flex flex-wrap gap-2">{GROUPS.map(g=><motion.button key={g} whileTap={{scale:.95}} onClick={()=>set('g')(g)} className={`btn !py-1.5 ${f.g===g?'bg-amber-500 text-white':'btn-ghost'}`}>{t(g==='all'?'all':'g_'+g)}</motion.button>)}</div>
   <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
    <Sel label={t('sex')} v={f.sex} on={set('sex')} opts={[['all',t('all')],['m',t('male')],['f',t('female')]]}/>
    <Sel label={t('age_f')} v={f.age} on={set('age')} opts={[['all',t('all')],['baby',t('age_baby')],['young',t('age_young')],['adult',t('age_adult')]]}/>
    <Sel label={t('vac')} v={f.vac} on={set('vac')} opts={[['all',t('all')],['yes',t('vac_yes')]]}/>
    <Sel label={t('status')} v={f.st} on={set('st')} opts={[['all',t('all')],['free',t('st_free')],['shop',t('st_shop')]]}/>
    <Sel label={t('sort')} v={f.sort} on={set('sort')} opts={[['pop',t('sort_pop')],['age',t('sort_age')],['price',t('sort_price')]]}/></div></div>
  <p className="mb-4 text-sm font-semibold opacity-60">{t('found')}: {list.length}</p>
  {list.length?<motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"><AnimatePresence>{list.map((a,i)=><AnimalCard key={a.id} a={a} i={i}/>)}</AnimatePresence></motion.div>:<p className="text-center py-20 opacity-60">{t('none')}</p>}</div>}
