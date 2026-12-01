import {AnimatePresence,motion} from 'framer-motion';
import {PawPrint,Sun,Moon,Heart,ShoppingBag} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {LANGS} from '../data/translations';
const Badge=({n})=>n>0?<span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold grid place-items-center">{n}</span>:null;
export default function Navbar(){
 const {t,lang,setLang,theme,setTheme,page,go,favs,cart}=useApp();
 const links=[['home','nav_home'],['catalog','nav_catalog'],['tomodachi','nav_tomo']];
 const L=(cls)=>links.map(([k,l])=><button key={k} onClick={()=>go(k)} className={`${cls} rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${page===k?'bg-amber-500 text-white':'hover:bg-stone-900/5 dark:hover:bg-white/10'}`}>{t(l)}</button>);
 return <header className="fixed top-3 inset-x-3 z-40">
  <nav className="mx-auto max-w-7xl flex items-center justify-between gap-2 rounded-full px-4 py-2 backdrop-blur-xl bg-white/70 dark:bg-[#181B22]/70 border border-stone-200/60 dark:border-white/10 shadow-lg transition-colors duration-500">
   <button onClick={()=>go('home')} className="flex items-center gap-2 font-display text-xl font-extrabold"><PawPrint className="text-amber-500"/>AdoptMe</button>
   <div className="hidden md:flex gap-1">{L('')}</div>
   <div className="flex items-center gap-1.5">
    <div className="flex rounded-full bg-stone-900/5 dark:bg-white/10 p-0.5">{LANGS.map(l=><button key={l} onClick={()=>setLang(l)} className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${lang===l?'bg-white dark:bg-[#0F1115] shadow':''}`}>{l}</button>)}</div>
    <button aria-label="theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="btn-ghost !p-2 w-9 h-9 overflow-hidden"><AnimatePresence mode="wait" initial={false}><motion.span key={theme} initial={{rotate:-90,scale:0,opacity:0}} animate={{rotate:0,scale:1,opacity:1}} exit={{rotate:90,scale:0,opacity:0}} transition={{duration:.25}}>{theme==='dark'?<Moon size={18}/>:<Sun size={18}/>}</motion.span></AnimatePresence></button>
    <button aria-label={t('nav_fav')} onClick={()=>go('favorites')} className="btn-ghost !p-2 w-9 h-9 relative"><Heart size={18}/><Badge n={favs.length}/></button>
    <button aria-label={t('nav_cart')} onClick={()=>go('cart')} className="btn-ghost !p-2 w-9 h-9 relative"><ShoppingBag size={18}/><Badge n={cart.reduce((s,i)=>s+i.qty,0)}/></button>
   </div></nav>
  <div className="md:hidden flex justify-center gap-1 mt-2">{L('bg-white/70 dark:bg-[#181B22]/70 backdrop-blur')}</div></header>}
