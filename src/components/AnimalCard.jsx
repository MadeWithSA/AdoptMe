import {motion} from 'framer-motion';
import {Heart,ShoppingBag,Check} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {onImgErr} from '../data/animals';
export default function AnimalCard({a,i=0}){
 const {lang,t,favs,toggleFav,cart,addCart,setOpen,money,ageText}=useApp();
 const fav=favs.includes(a.id),inCart=cart.some(c=>c.key==='a'+a.id);
 return <motion.article layout initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.9}} transition={{delay:(i%8)*.05}} whileHover={{y:-8}} className="card overflow-hidden flex flex-col">
  <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={()=>setOpen(a.id)}>
   <img src={a.image} onError={onImgErr(a)} alt={a.name[lang]} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"/>
   <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${a.isAdoptionFree?'bg-emerald-500':'bg-orange-500'}`}>{t(a.isAdoptionFree?'free_tag':'shop_tag')}</span>
   <motion.button aria-label="favorite" whileTap={{scale:.8}} onClick={e=>{e.stopPropagation();toggleFav(a.id)}} className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/90 grid place-items-center shadow">
    <motion.span key={String(fav)} initial={{scale:.5}} animate={{scale:[1.5,1]}} transition={{type:'spring',stiffness:400}}><Heart size={18} className={fav?'fill-rose-500 text-rose-500':'text-stone-600'}/></motion.span></motion.button></div>
  <div className="p-4 flex flex-col gap-2 flex-1">
   <div><h3 className="text-xl font-extrabold">{a.name[lang]}</h3><p className="text-sm opacity-60">{a.breed} · {ageText(a.age)}</p></div>
   <div className="flex flex-wrap gap-1">{a.character.slice(0,2).map(c=><span key={c} className="chip">{t('tr_'+c)}</span>)}</div>
   <div className="mt-auto flex items-center justify-between pt-2"><b className="text-sm">{money(a.price.usd)}</b>
    <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>addCart('a'+a.id)} disabled={inCart} className="btn-primary !px-4 !py-2">{inCart?<Check size={16}/>:<ShoppingBag size={16}/>}{t(inCart?'in_cart':a.isAdoptionFree?'adopt':'to_cart')}</motion.button></div></div></motion.article>}
