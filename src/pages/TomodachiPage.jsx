import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {Utensils,Gamepad2,Droplets,Moon} from 'lucide-react';
import {useApp} from '../context/AppContext';
import Bar from '../components/Bar';
const clamp=v=>Math.max(0,Math.min(100,v));
const decay=(p,n)=>{const r=p.sleep?{...p,hu:clamp(p.hu-.3*n),ha:clamp(p.ha-.2*n),en:clamp(p.en+3*n),cn:clamp(p.cn-.2*n)}:{...p,hu:clamp(p.hu-1.2*n),ha:clamp(p.ha-.8*n),en:clamp(p.en-.7*n),cn:clamp(p.cn-.6*n)};if(r.sleep&&r.en>=100)r.sleep=false;return r};
const FOODS=['🐟','🦴','🥕'];
function PetSVG({type,mood,dirty,wag}){
 const col={cat:'#F59E0B',dog:'#C99A62',rabbit:'#F1E6DD'}[type],dk={cat:'#D97706',dog:'#A87B45',rabbit:'#E3CFC1'}[type];
 const box={transformBox:'fill-box',transformOrigin:'center'};
 const blink={scaleY:[1,1,1,.08,1],transition:{duration:3.5,repeat:Infinity,times:[0,.9,.93,.96,1]}};
 const mouth={happy:'M86 106 Q100 120 114 106',sad:'M86 112 Q100 102 114 112',neutral:'M90 108 Q100 112 110 108',sleep:'M94 110 Q100 113 106 110'}[mood];
 return <svg viewBox="0 0 200 200" className="w-56 h-56 drop-shadow-xl">
  <motion.ellipse cx="152" cy="150" rx="22" ry="9" fill={dk} style={{transformBox:'fill-box',transformOrigin:'left center'}} animate={wag?{rotate:[-25,25,-25]}:{rotate:0}} transition={{duration:.5,repeat:Infinity}}/>
  <ellipse cx="100" cy="145" rx="54" ry="40" fill={col}/>
  {type==='cat'&&<><polygon points="62,60 66,20 96,46" fill={col}/><polygon points="138,60 134,20 104,46" fill={col}/></>}
  {type==='dog'&&<><ellipse cx="58" cy="78" rx="14" ry="30" fill={dk} transform="rotate(12 58 78)"/><ellipse cx="142" cy="78" rx="14" ry="30" fill={dk} transform="rotate(-12 142 78)"/></>}
  {type==='rabbit'&&<><ellipse cx="78" cy="30" rx="12" ry="34" fill={col}/><ellipse cx="122" cy="30" rx="12" ry="34" fill={col}/><ellipse cx="78" cy="32" rx="6" ry="24" fill="#F9A8D4"/><ellipse cx="122" cy="32" rx="6" ry="24" fill="#F9A8D4"/></>}
  <circle cx="100" cy="88" r="46" fill={col}/>
  {mood==='sleep'?<><path d="M72 88 Q82 96 92 88" stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round"/><path d="M108 88 Q118 96 128 88" stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round"/></>
   :<><motion.ellipse cx="82" cy="86" rx="6" ry="8" fill="#1c1917" style={box} animate={blink}/><motion.ellipse cx="118" cy="86" rx="6" ry="8" fill="#1c1917" style={box} animate={blink}/></>}
  <ellipse cx="100" cy="99" rx="5" ry="3.5" fill="#be185d"/><path d={mouth} stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round"/>
  <circle cx="68" cy="102" r="7" fill="#FB7185" opacity=".35"/><circle cx="132" cy="102" r="7" fill="#FB7185" opacity=".35"/>
  {dirty&&<><circle cx="84" cy="62" r="4" fill="#78350f" opacity=".5"/><circle cx="120" cy="150" r="5" fill="#78350f" opacity=".5"/><circle cx="78" cy="150" r="4" fill="#78350f" opacity=".5"/></>}</svg>}
export default function TomodachiPage(){
 const {t,pet,setPet}=useApp();
 const [name,setName]=useState('');const [type,setType]=useState('cat');
 const [fx,setFx]=useState([]);const [foods,setFoods]=useState(false);const [ball,setBall]=useState(null);
 useEffect(()=>{if(!pet)return;const n=Math.min(150,Math.floor((Date.now()-(pet.t||Date.now()))/4000));if(n>0)setPet(p=>({...decay(p,n),t:Date.now()}))},[]);
 useEffect(()=>{if(!pet)return;const id=setInterval(()=>setPet(p=>p?{...decay(p,1),t:Date.now()}:p),4000);return()=>clearInterval(id)},[!!pet]);
 useEffect(()=>{if(!ball)return;const id=setInterval(()=>setBall(b=>!b||b.n<=1?null:{x:10+Math.random()*75,y:10+Math.random()*55,n:b.n-1}),800);return()=>clearInterval(id)},[!!ball]);
 const burst=(em,n=6)=>{const items=Array.from({length:n},(_,i)=>({id:Math.random(),e:em[i%em.length],x:(Math.random()-.5)*180}));setFx(f=>[...f,...items]);setTimeout(()=>setFx(f=>f.filter(x=>!items.includes(x))),1500)};
 useEffect(()=>{if(!pet?.sleep)return;const id=setInterval(()=>burst(['💤'],1),1300);return()=>clearInterval(id)},[pet?.sleep]);
 const act=(patch,kind,xp)=>setPet(p=>({...p,...Object.fromEntries(Object.entries(patch).map(([k,v])=>[k,clamp(p[k]+v)])),xp:p.xp+xp,acts:{...p.acts,[kind]:(p.acts[kind]||0)+1}}));
 if(!pet)return <div className="space-y-8 max-w-2xl mx-auto"><Banner t={t}/>
  <div className="card p-6 space-y-5"><h2 className="text-2xl font-extrabold">{t('tomo_pick')}</h2>
   <div className="grid grid-cols-3 gap-3">{[['cat','🐱'],['dog','🐶'],['rabbit','🐰']].map(([k,e])=><motion.button key={k} whileHover={{scale:1.05}} whileTap={{scale:.95}} onClick={()=>setType(k)} className={`rounded-3xl p-5 text-center border-2 ${type===k?'border-amber-500 bg-amber-500/10':'border-transparent bg-stone-900/5 dark:bg-white/5'}`}><div className="text-5xl">{e}</div><b className="text-sm">{t('p_'+k)}</b></motion.button>)}</div>
   <input value={name} onChange={e=>setName(e.target.value)} placeholder={t('p_name')} maxLength={16} className="inp"/>
   <button onClick={()=>setPet({type,name:name.trim()||t('p_'+type),hu:80,ha:80,en:80,cn:80,xp:0,acts:{},sleep:false,t:Date.now()})} className="btn-primary w-full">{t('start')}</button></div></div>;
 const lvl=Math.min(10,1+Math.floor(pet.xp/40)),prog=lvl>=10?100:(pet.xp%40)/40*100;
 const mood=pet.sleep?'sleep':pet.hu<25||pet.ha<25?'sad':pet.ha>60?'happy':'neutral';
 const total=Object.values(pet.acts).reduce((s,n)=>s+n,0);
 const ach=[['a1',total>=15],['a2',(pet.acts.feed||0)>=8],['a3',(pet.acts.wash||0)>=5],['a4',lvl>=5]];
 const feed=e=>{act({hu:22,ha:4},'feed',6);burst([e,'❤️']);setFoods(false)};
 return <div className="space-y-6 max-w-3xl mx-auto"><Banner t={t}/>
  <div className="card p-4 relative overflow-hidden">
   <div className="relative h-80 rounded-2xl bg-gradient-to-b from-sky-100 to-amber-100 dark:from-[#1d2433] dark:to-[#2a2118] grid place-items-end justify-center overflow-hidden">
    <motion.div animate={pet.sleep?{y:0}:{y:[0,-6,0]}} transition={{duration:2,repeat:Infinity}} whileTap={{scale:.92}} className="cursor-pointer pb-2" onClick={()=>{if(pet.sleep)return;act({ha:2},'pet',1);burst(['❤️','🎵'],3)}}><PetSVG type={pet.type} mood={mood} dirty={pet.cn<35} wag={!pet.sleep&&pet.ha>50}/></motion.div>
    {ball&&<motion.button key={ball.n} initial={{scale:0}} animate={{scale:1}} onClick={()=>{act({ha:6,en:-2},'play',3);burst(['⚽','❤️'],3);setBall(b=>b&&{...b,n:Math.max(1,b.n-2)})}} style={{left:`${ball.x}%`,top:`${ball.y}%`}} className="absolute text-4xl">⚽</motion.button>}
    {ball&&<span className="absolute left-3 top-3 text-xs font-bold bg-white/80 text-stone-800 rounded-full px-3 py-1">{t('ball_hint')}</span>}
    <AnimatePresence>{fx.map(f=><motion.span key={f.id} initial={{y:0,x:f.x,opacity:1,scale:.6}} animate={{y:-150,opacity:0,scale:1.3}} exit={{opacity:0}} transition={{duration:1.4}} className="absolute left-1/2 bottom-24 text-2xl pointer-events-none">{f.e}</motion.span>)}</AnimatePresence>
    <motion.div animate={{opacity:pet.sleep?.55:0}} transition={{duration:.8}} className="absolute inset-0 bg-indigo-950 pointer-events-none"/></div>
   <div className="mt-4 flex items-center justify-between"><h2 className="font-display text-2xl font-extrabold">{pet.name}</h2><span className="chip">{t('level')} {lvl}</span></div>
   <div className="h-1.5 rounded-full bg-stone-200 dark:bg-white/10 mt-2 overflow-hidden"><motion.div animate={{width:`${prog}%`}} className="h-full bg-emerald-500"/></div></div>
  <div className="card p-5 grid sm:grid-cols-2 gap-4"><Bar label={`🍖 ${t('hunger')}`} v={pet.hu}/><Bar label={`😊 ${t('happy')}`} v={pet.ha} color="from-rose-400 to-orange-400"/><Bar label={`⚡ ${t('energy')}`} v={pet.en} color="from-sky-400 to-indigo-500"/><Bar label={`🫧 ${t('clean')}`} v={pet.cn} color="from-emerald-400 to-teal-500"/></div>
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
   <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} disabled={pet.sleep} onClick={()=>setFoods(v=>!v)} className="btn-primary"><Utensils size={16}/>{t('feed')}</motion.button>
   <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} disabled={pet.sleep||!!ball} onClick={()=>setBall({x:50,y:30,n:10})} className="btn-primary"><Gamepad2 size={16}/>{t('play')}</motion.button>
   <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} disabled={pet.sleep} onClick={()=>{act({cn:30,ha:2},'wash',5);burst(['🫧','🫧','✨'],8)}} className="btn-primary"><Droplets size={16}/>{t('wash')}</motion.button>
   <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>{setPet(p=>({...p,sleep:!p.sleep}));setFoods(false);if(!pet.sleep)act({},'sleep',2)}} className="btn-primary !from-indigo-500 !to-violet-600"><Moon size={16}/>{t(pet.sleep?'wake':'sleep')}</motion.button></div>
  <AnimatePresence>{foods&&<motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="flex justify-center gap-3">{FOODS.map(e=><motion.button key={e} whileHover={{scale:1.2}} whileTap={{scale:.9}} onClick={()=>feed(e)} className="card !rounded-full w-16 h-16 text-3xl">{e}</motion.button>)}</motion.div>}</AnimatePresence>
  <div className="card p-5"><h3 className="font-extrabold mb-3">{t('ach')}</h3><div className="flex flex-wrap gap-2">{ach.map(([k,ok])=><span key={k} className={`rounded-full px-4 py-1.5 text-sm font-bold ${ok?'bg-amber-500 text-white':'bg-stone-900/5 dark:bg-white/10 opacity-50'}`}>{ok?'🏆':'🔒'} {t(k)}</span>)}</div></div>
  <button onClick={()=>{if(window.confirm(t('reset')+'?'))setPet(null)}} className="btn-ghost mx-auto">{t('reset')}</button></div>}
const Banner=({t})=><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="rounded-3xl p-8 bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-xl"><p className="font-display text-2xl md:text-3xl font-extrabold leading-snug">{t('tomo_msg')}</p></motion.div>;
