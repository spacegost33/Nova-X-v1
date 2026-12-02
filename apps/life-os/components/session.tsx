import React,{createContext,useContext,useState,useEffect} from 'react';
type Session={token:string;signIn:(token:string)=>void;signOut:()=>void};
const Context=createContext<Session|null>(null);
export function SessionProvider({children}:{children:React.ReactNode}){
  const [token,setToken]=useState('');
  useEffect(()=>{if(!token)return;const timer=setTimeout(()=>setToken(''),60*60*1000);return ()=>clearTimeout(timer)},[token]);
  return <Context.Provider value={{token,signIn:setToken,signOut:()=>setToken('')}}>{children}</Context.Provider>;
}
export function useSession(){const value=useContext(Context);if(!value)throw new Error('SessionProvider required');return value}
