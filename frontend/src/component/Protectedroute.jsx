import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import {Appcontext} from '../contextAPI/AppContext'



const Protectedroute = ({children}) => {
   const {isAuth}=useContext(Appcontext);
   const token = localStorage.getItem("tokendata");
  
  if (!token || !isAuth) {
    return <Navigate to={'/login'}/>
  }
  return (
    <>
     {children}
    </>
  )
}

export default Protectedroute