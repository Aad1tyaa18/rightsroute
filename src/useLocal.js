import {useState} from 'react';
// useState that persists to localStorage on this device only. Fails safely if storage is blocked.
export default function useLocal(key,initial){
  const [v,setV]=useState(()=>{try{const x=localStorage.getItem(key);return x?JSON.parse(x):initial}catch{return initial}});
  const set=n=>{setV(n);try{localStorage.setItem(key,JSON.stringify(n))}catch{}};
  return [v,set];
}
