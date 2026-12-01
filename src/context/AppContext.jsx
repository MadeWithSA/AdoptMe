import {createContext,useContext,useEffect,useState} from 'react';
import {tr} from '../data/translations';
import {animals,goods} from '../data/animals';
const C=createContext();
export const useApp=()=>useContext(C);
const ls=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};
function useLS(k,d){const [v,s]=useState(()=>ls(k,d));useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return [v,s]}
export function AppProvider({children}){
 const [lang,setLang]=useLS('am_lang','ru');const [theme,setTheme]=useLS('am_theme','light');
 const [cart,setCart]=useLS('am_cart',[]);const [favs,setFavs]=useLS('am_favs',[]);const [pet,setPet]=useLS('am_pet',null);
 const [page,setPage]=useState('home');const [open,setAnimal]=useState(null);
 const setOpen=id=>{setAnimal(id);if(id!=null){setPage('animal');window.scrollTo(0,0)}};
 useEffect(()=>{document.documentElement.classList.toggle('dark',theme==='dark');document.documentElement.lang=lang},[theme,lang]);
 const t=k=>tr(lang,k);
 const go=p=>{setPage(p);setAnimal(null);window.scrollTo(0,0)};
 const toggleFav=id=>setFavs(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);
 const addCart=key=>setCart(c=>{const x=c.find(i=>i.key===key);if(x)return key[0]==='a'?c:c.map(i=>i.key===key?{...i,qty:i.qty+1}:i);return [...c,{key,qty:1}]});
 const decCart=key=>setCart(c=>c.map(i=>i.key===key?{...i,qty:i.qty-1}:i).filter(i=>i.qty>0));
 const removeCart=key=>setCart(c=>c.filter(i=>i.key!==key));
 const clearCart=()=>setCart([]);
 const lookup=key=>{if(key[0]==='a'){const a=animals.find(x=>x.id===+key.slice(1));return a&&{key,kind:'animal',a,usd:a.price.usd}}const g=goods.find(x=>'g:'+x.id===key);return g&&{key,kind:'good',g,usd:g.usd}};
 const money=usd=>usd===0?t('free_price'):`${Math.round(usd*12700).toLocaleString('ru-RU')} ${t('sum')} · $${usd}`;
 const ageText=m=>m<12?`${m} ${t('mo')}`:`${Math.floor(m/12)} ${t('yr')}`;
 return <C.Provider value={{lang,setLang,theme,setTheme,t,cart,favs,page,go,open,setOpen,toggleFav,addCart,decCart,removeCart,clearCart,lookup,money,ageText,pet,setPet}}>{children}</C.Provider>}
