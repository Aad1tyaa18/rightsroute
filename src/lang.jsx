import {createContext,useContext,useEffect,useState,useCallback} from 'react';
import useLocal from './useLocal';import {T} from './data/content';
const Ctx=createContext();
export function LangProvider({children}){
  const [lang,setLang]=useLocal('rr_lang','en');
  const [saved,setSaved]=useLocal('rr_saved',[]);
  const [msg,setMsg]=useState('');
  useEffect(()=>{document.documentElement.lang=lang},[lang]);
  const show=useCallback(s=>{setMsg(s);setTimeout(()=>setMsg(''),2500)},[]);
  const toggleSave=id=>setSaved(saved.includes(id)?saved.filter(k=>k!==id):[...saved,id]);
  return <Ctx.Provider value={{lang,setLang,t:T[lang],pick:o=>o[lang],saved,setSaved,toggleSave,msg,show}}>{children}</Ctx.Provider>;
}
export const useLang=()=>useContext(Ctx);
