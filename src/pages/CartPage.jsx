import {useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {Trash2,Plus,Minus,Check} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {goods,onImgErr} from '../data/animals';
export default function CartPage(){
 const {t,lang,cart,lookup,addCart,decCart,removeCart,clearCart,money,go}=useApp();
 const [code,setCode]=useState('');const [promo,setPromo]=useState(null);
 const [form,setForm]=useState({name:'',phone:'',addr:'',exp:'none',note:''});const [err,setErr]=useState({});const [done,setDone]=useState(null);
 const rows=cart.map(c=>{const l=lookup(c.key);return l&&{...l,qty:c.qty}}).filter(Boolean);
 const pSum=rows.filter(r=>r.kind==='animal').reduce((s,r)=>s+r.usd,0),gSum=rows.filter(r=>r.kind==='good').reduce((s,r)=>s+r.usd*r.qty,0);
 const disc=promo===true?gSum*.15:0,total=pSum+gSum-disc;
 const setF=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
 const submit=e=>{e.preventDefault();const er={};
  if(form.name.trim().length<2)er.name=1;if(form.phone.replace(/\D/g,'').length<9)er.phone=1;if(form.addr.trim().length<5)er.addr=1;
  setErr(er);if(Object.keys(er).length||!rows.length)return;
  setDone({no:`AM-${Math.floor(1e4+Math.random()*9e4)}`,rows,total,name:form.name});clearCart()};
 const nm=r=>r.kind==='animal'?r.a.name[lang]:t('g_'+r.g.id);
 if(done)return <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} className="card max-w-md mx-auto p-8 text-center">
  <svg viewBox="0 0 52 52" className="w-20 h-20 mx-auto"><circle cx="26" cy="26" r="24" fill="#10b981"/><motion.path d="M14 27l8 8 16-17" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{delay:.3,duration:.5}}/></svg>
  <h2 className="text-3xl font-extrabold mt-4">{t('done_t')}</h2><p className="opacity-70">{t('done_s')}</p>
  <div className="mt-6 text-left text-sm border-t border-dashed border-stone-300 dark:border-white/20 pt-4 space-y-1"><p className="font-bold">{t('order')}{done.no} · {done.name}</p>{done.rows.map(r=><div key={r.key} className="flex justify-between"><span>{nm(r)} {r.kind==='good'&&`×${r.qty}`}</span><span>${r.usd*r.qty}</span></div>)}<div className="flex justify-between font-extrabold text-base pt-2"><span>{t('total')}</span><span>{money(Math.round(done.total*100)/100)}</span></div></div>
  <button onClick={()=>{setDone(null);go('catalog')}} className="btn-primary mt-6">{t('to_catalog')}</button></motion.div>;
 return <div className="grid lg:grid-cols-[1fr_24rem] gap-8">
  <div className="space-y-6"><h1 className="text-4xl font-extrabold">{t('cart_t')}</h1>
   {rows.length?<div className="space-y-3"><AnimatePresence>{rows.map(r=><motion.div key={r.key} layout initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:40}} className="card p-3 flex items-center gap-4">
    {r.kind==='animal'?<img src={r.a.image} onError={onImgErr(r.a)} alt="" className="w-16 h-16 rounded-2xl object-cover"/>:<span className="w-16 h-16 rounded-2xl bg-amber-500/10 grid place-items-center text-3xl">{r.g.e}</span>}
    <div className="flex-1"><b>{nm(r)}</b><p className="text-sm opacity-60">{money(r.usd)}</p></div>
    {r.kind==='good'&&<div className="flex items-center gap-2"><button aria-label="minus" onClick={()=>decCart(r.key)} className="btn-ghost !p-1.5"><Minus size={14}/></button><b>{r.qty}</b><button aria-label="plus" onClick={()=>addCart(r.key)} className="btn-ghost !p-1.5"><Plus size={14}/></button></div>}
    <button aria-label="remove" onClick={()=>removeCart(r.key)} className="btn-ghost !p-2 text-rose-500"><Trash2 size={16}/></button></motion.div>)}</AnimatePresence></div>
   :<div className="card p-10 text-center"><p className="text-xl font-bold">{t('cart_empty')}</p><button onClick={()=>go('catalog')} className="btn-primary mt-4">{t('to_catalog')}</button></div>}
   <div><h3 className="font-extrabold text-xl mb-3">{t('rec_t')}</h3><div className="flex flex-wrap gap-2">{goods.filter(g=>!cart.some(c=>c.key==='g:'+g.id)).map(g=><motion.button key={g.id} whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>addCart('g:'+g.id)} className="card !rounded-full px-4 py-2 text-sm font-semibold flex items-center gap-2">{g.e} {t('g_'+g.id)} ${g.usd}<Plus size={14} className="text-orange-500"/></motion.button>)}</div></div></div>
  <div className="space-y-5">
   <div className="card p-5 space-y-3"><div className="flex gap-2"><input value={code} onChange={e=>setCode(e.target.value)} placeholder={t('promo')} className="inp"/><button onClick={()=>setPromo(code.trim().toUpperCase()==='ADOPT2026')} className="btn-ghost">{t('apply')}</button></div>
    {promo!==null&&<p className={`text-sm font-semibold ${promo?'text-emerald-500':'text-rose-500'}`}>{promo?<Check size={14} className="inline"/>:null} {t(promo?'promo_ok':'promo_bad')}</p>}
    <div className="text-sm space-y-1"><div className="flex justify-between"><span>{t('sub_pets')}</span><span>${pSum}</span></div><div className="flex justify-between"><span>{t('sub_goods')}</span><span>${gSum}</span></div>{disc>0&&<div className="flex justify-between text-emerald-500"><span>{t('discount')}</span><span>−${disc.toFixed(2)}</span></div>}
     <div className="flex justify-between text-lg font-extrabold pt-2 border-t border-stone-200 dark:border-white/10"><span>{t('total')}</span><span>{money(Math.round(total*100)/100)}</span></div></div></div>
   <form onSubmit={submit} className="card p-5 space-y-3" noValidate><h3 className="font-extrabold text-lg">{t('f_title')}</h3>
    {[['name','f_name'],['phone','f_phone'],['addr','f_addr']].map(([k,l])=><div key={k}><input value={form[k]} onChange={setF(k)} placeholder={t(l)} className={`inp ${err[k]?'!border-rose-500':''}`}/>{err[k]&&<p className="text-xs text-rose-500 mt-1">{t('f_err')}</p>}</div>)}
    <select value={form.exp} onChange={setF('exp')} className="inp"><option value="none">{t('exp_none')}</option><option value="some">{t('exp_some')}</option><option value="lots">{t('exp_lots')}</option></select>
    <textarea value={form.note} onChange={setF('note')} placeholder={t('f_note')} rows={3} className="inp"/>
    <motion.button whileHover={{scale:1.03}} whileTap={{scale:.96}} disabled={!rows.length} className="btn-primary w-full">{t('send')}</motion.button></form></div></div>}
