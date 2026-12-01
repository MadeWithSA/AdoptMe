import {useState} from 'react';
import {motion} from 'framer-motion';
import {Check,X,Heart,ShoppingBag,ChevronRight,ShieldCheck,Plus,ArrowLeft} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {animals,goods,onImgErr} from '../data/animals';
import Bar from '../components/Bar';
import AnimalCard from '../components/AnimalCard';
const VIEWS=[{p:'center',s:1},{p:'20% 20%',s:1.7},{p:'80% 40%',s:1.7},{p:'50% 90%',s:1.7}];
const Pass=({ok,label})=><div className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold ${ok?'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300':'bg-stone-500/10 opacity-60'}`}>{ok?<Check size={16}/>:<X size={16}/>}{label}</div>;
export default function AnimalPage(){
 const {open,go,setOpen,t,lang,favs,toggleFav,cart,addCart,money,ageText}=useApp();
 const [v,setV]=useState(0);
 const a=animals.find(x=>x.id===open);
 if(!a)return <div className="text-center py-24"><p className="text-xl font-bold">{t('nf')}</p><button onClick={()=>go('catalog')} className="btn-primary mt-4">{t('to_catalog')}</button></div>;
 const inCart=cart.some(c=>c.key==='a'+a.id),fav=favs.includes(a.id);
 const similar=animals.filter(x=>x.group===a.group&&x.id!==a.id).slice(0,4);
 const specs=[['breed_l',a.breed],['kind_l',t('g_'+a.group)],['age_f',ageText(a.age)],['sex',t(a.gender==='m'?'male':'female')],['weight',`${a.weight} ${t('kg')}`],['status',t(a.isAdoptionFree?'free_tag':'shop_tag')]];
 return <div className="space-y-10" key={a.id}>
  <nav className="flex flex-wrap items-center gap-1 text-sm opacity-70"><button onClick={()=>go('catalog')} className="flex items-center gap-1 hover:text-orange-500"><ArrowLeft size={14}/>{t('back')}</button><ChevronRight size={14}/><span>{t('g_'+a.group)}</span><ChevronRight size={14}/><b>{a.name[lang]}</b></nav>
  <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_20rem] gap-8 items-start">
   <div className="flex flex-col-reverse sm:flex-row gap-3">
    <div className="flex sm:flex-col gap-2">{VIEWS.map((x,i)=><button key={i} onClick={()=>setV(i)} className={`w-16 h-16 rounded-2xl overflow-hidden border-2 ${v===i?'border-orange-500':'border-transparent opacity-70'}`}><img src={a.image} onError={onImgErr(a)} alt="" style={{objectPosition:x.p,transform:`scale(${x.s})`}} className="w-full h-full object-cover"/></button>)}</div>
    <div className="card overflow-hidden flex-1 aspect-square"><img src={a.image} onError={onImgErr(a)} alt={a.name[lang]} style={{objectPosition:VIEWS[v].p,transform:`scale(${VIEWS[v].s})`}} className="w-full h-full object-cover transition-transform duration-500"/></div></div>
   <div className="space-y-6">
    <div><span className={`rounded-full px-3 py-1 text-xs font-bold text-white ${a.isAdoptionFree?'bg-emerald-500':'bg-orange-500'}`}>{t(a.isAdoptionFree?'free_tag':'shop_tag')}</span><h1 className="text-4xl font-extrabold mt-3">{a.name[lang]}</h1><p className="opacity-60">{a.breed}</p></div>
    <div><h3 className="font-extrabold mb-2">{t('specs')}</h3><dl className="text-sm">{specs.map(([k,val])=><div key={k} className="flex justify-between py-2 border-b border-stone-200 dark:border-white/10"><dt className="opacity-60">{t(k)}</dt><dd className="font-semibold">{val}</dd></div>)}</dl></div>
    <div className="grid gap-3"><Bar label={t('activity')} v={a.activity}/><Bar label={t('friendly')} v={a.friendliness} color="from-emerald-400 to-emerald-600"/></div></div>
   <aside className="card p-5 space-y-4 lg:sticky lg:top-28">
    <b className="block text-2xl text-orange-500">{money(a.price.usd)}</b>
    <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>addCart('a'+a.id)} disabled={inCart} className="btn-primary w-full !py-3.5"><ShoppingBag size={16}/>{t(inCart?'in_cart':a.isAdoptionFree?'adopt':'to_cart')}</motion.button>
    {inCart&&<button onClick={()=>go('cart')} className="btn-ghost w-full">{t('nav_cart')}</button>}
    <button onClick={()=>toggleFav(a.id)} className="btn-ghost w-full"><Heart size={16} className={fav?'fill-rose-500 text-rose-500':''}/>{t('nav_fav')}</button>
    <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-300 font-semibold"><ShieldCheck size={18}/>{t('st3')} 24/7</div></aside></div>
  <div className="grid md:grid-cols-2 gap-6">
   <div className="card p-6 space-y-3"><h3 className="font-extrabold text-xl">{t('about')}</h3><p className="opacity-80 leading-relaxed">{a.description[lang]}</p><div className="flex flex-wrap gap-1">{a.character.map(c=><span key={c} className="chip">{t('tr_'+c)}</span>)}</div>
    <h3 className="font-extrabold text-xl pt-2">{t('care')}</h3><ul className="list-disc pl-5 opacity-80">{a.careTips[lang].map(x=><li key={x}>{x}</li>)}</ul></div>
   <div className="card p-6 space-y-5"><div><h3 className="font-extrabold text-xl mb-3">{t('passport')}</h3><div className="grid grid-cols-2 gap-2"><Pass ok={a.vaccinated} label={t('vacc')}/><Pass ok={a.chipped} label={t('chip')}/><Pass ok={a.sterilized} label={t('ster')}/><Pass ok={a.documents} label={t('docs')}/></div></div>
    <div><h3 className="font-extrabold text-xl mb-3">{t('trousseau')}</h3><div className="flex flex-wrap gap-2">{goods.map(g=><motion.button key={g.id} whileTap={{scale:.95}} onClick={()=>addCart('g:'+g.id)} className="btn-ghost !px-3 !py-1.5">{g.e} {t('g_'+g.id)} ${g.usd}<Plus size={14}/></motion.button>)}</div></div></div></div>
  {similar.length>0&&<section><h2 className="text-3xl font-extrabold mb-5">{t('similar')}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{similar.map((x,i)=><AnimalCard key={x.id} a={x} i={i}/>)}</div></section>}</div>}
