import {useEffect,useRef,useState} from 'react';
import {motion,useMotionValue,useSpring,useTransform,useInView,animate} from 'framer-motion';
import {PawPrint,Search,Heart,Home,Sparkles,Star,ArrowRight,ShieldCheck} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {animals,onImgErr} from '../data/animals';
import AnimalCard from '../components/AnimalCard';
function Count({to,suffix=''}){const ref=useRef(null);const v=useInView(ref,{once:true});const [n,setN]=useState(0);
 useEffect(()=>{if(!v)return;const c=animate(0,to,{duration:2,onUpdate:x=>setN(Math.round(x))});return()=>c.stop()},[v,to]);
 return <span ref={ref}>{n.toLocaleString('ru-RU')}{suffix}</span>}
const MARQUEE=['Золотистый ретривер','Британская кошка','Карликовый кролик','Волнистый попугай','Привиты и чипированы','Бесплатно в добрые руки','Мейн-кун','Корги','Ветеринар 24/7','Сфинкс','Хаски','Документы в комплекте'];
export default function HomePage(){
 const {t,go,lang,setOpen}=useApp();
 const SKY=animals.find(a=>a.id===22);
 const mx=useMotionValue(0),my=useMotionValue(0);
 const rx=useSpring(useTransform(my,[-.5,.5],[14,-14]),{stiffness:150,damping:15}),ry=useSpring(useTransform(mx,[-.5,.5],[-14,14]),{stiffness:150,damping:15});
 const move=e=>{const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5)};
 const steps=[[Search,'s1'],[Heart,'s2'],[Home,'s3'],[Sparkles,'s4']];
 return <div className="space-y-24">
  <section className="grid md:grid-cols-2 gap-10 items-center">
   <div><h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05]">{t('h1')}<br/>{t('h2')}</h1>
    <p className="mt-5 text-lg opacity-70 max-w-md">{t('hero_sub')}</p>
    <div className="mt-8 flex flex-wrap gap-3"><motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>go('catalog')} className="btn-primary !px-7 !py-3.5">{t('cta_pick')}<ArrowRight size={16}/></motion.button>
     <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>go('tomodachi')} className="btn-ghost !px-7 !py-3.5">{t('cta_tomo')}</motion.button></div></div>
   <div className="relative grid place-items-center h-[26rem]" onMouseMove={move} onMouseLeave={()=>{mx.set(0);my.set(0)}}>
    <motion.div style={{rotateX:rx,rotateY:ry,transformPerspective:900}} onClick={()=>setOpen(22)} className="card w-72 h-80 overflow-hidden relative cursor-pointer">
     <img src={SKY.image} onError={onImgErr(SKY)} alt={SKY.name.ru} className="w-full h-full object-cover"/>
     <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/70 to-transparent text-white"><p className="font-display text-3xl font-extrabold flex items-center gap-2"><PawPrint size={24} className="text-amber-400"/>{SKY.name[lang]}</p><p className="text-sm opacity-90">{SKY.breed}</p></div></motion.div>
    <motion.span animate={{y:[0,-12,0]}} transition={{duration:4,repeat:Infinity}} className="absolute left-0 top-10 card !rounded-full px-4 py-2 text-sm font-bold flex gap-2 items-center"><Heart size={16} className="text-rose-500"/>{t('badge1')}</motion.span>
    <motion.span animate={{y:[0,12,0]}} transition={{duration:5,repeat:Infinity}} className="absolute right-0 bottom-10 card !rounded-full px-4 py-2 text-sm font-bold flex gap-2 items-center"><ShieldCheck size={16} className="text-emerald-500"/>{t('badge2')}</motion.span></div></section>
  <section className="overflow-hidden rounded-full bg-amber-500 text-white py-3 -mx-4"><div className="marquee flex w-max gap-10 font-bold">{[...MARQUEE,...MARQUEE].map((m,i)=><span key={i} className="whitespace-nowrap">🐾 {m}</span>)}</div></section>
  <section className="grid sm:grid-cols-3 gap-5">{[[1200,'+','st1'],[100,'%','st2'],[24,'/7','st3']].map(([n,s,l])=><div key={l} className="card p-8 text-center"><div className="font-display text-5xl font-extrabold text-orange-500"><Count to={n} suffix={s}/></div><p className="mt-2 opacity-70">{t(l)}</p></div>)}</section>
  <section><div className="flex justify-between items-end mb-6"><h2 className="text-4xl font-extrabold">{t('pop_t')}</h2><button onClick={()=>go('catalog')} className="btn-ghost">{t('pop_all')}<ArrowRight size={16}/></button></div>
   <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{[1,2,9,22].map((id,i)=><AnimalCard key={id} a={animals.find(a=>a.id===id)} i={i}/>)}</div></section>
  <section><h2 className="text-4xl font-extrabold mb-8">{t('how_t')}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{steps.map(([I,k],i)=><motion.div key={k} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.12}} className="card p-6"><div className="flex items-center gap-3 mb-3"><span className="w-10 h-10 rounded-2xl bg-orange-500 text-white grid place-items-center"><I size={20}/></span><span className="font-display text-3xl font-extrabold opacity-30">{i+1}</span></div><h3 className="font-extrabold text-lg">{t(k)}</h3><p className="text-sm opacity-70 mt-1">{t(k+'d')}</p></motion.div>)}</div></section>
  <section><h2 className="text-4xl font-extrabold mb-8">{t('rev_t')}</h2><div className="grid md:grid-cols-3 gap-5">{[['Азиза','r1','from-amber-400 to-orange-500'],['Тимур','r2','from-emerald-400 to-emerald-600'],['Лола','r3','from-rose-400 to-orange-400']].map(([n,k,g])=><div key={k} className="card p-6"><div className="flex gap-1 text-amber-500">{[0,1,2,3,4].map(i=><Star key={i} size={16} className="fill-amber-500"/>)}</div><p className="mt-3 leading-relaxed">“{t(k)}”</p><div className="mt-4 flex items-center gap-3"><span className={`w-10 h-10 rounded-full bg-gradient-to-br ${g} grid place-items-center text-white font-bold`}>{n[0]}</span><b>{n}</b></div></div>)}</div></section></div>}
