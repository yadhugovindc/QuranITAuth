import React from 'react'
import { useState } from 'react';
import { createContext } from 'react'

export const Appcontext=createContext();

export const AppProvider=({children})=>{

  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('tokendata'));

 
  
  return(
    <Appcontext.Provider value={{isAuth,setIsAuth}}>
       {children}
    </Appcontext.Provider>
  )
}