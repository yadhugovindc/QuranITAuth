import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Register from './pages/Register';
import Login from './pages/Login';
import { ToastContainer, toast } from 'react-toastify';
import Home from './pages/Home';
import Protectedroute from './component/Protectedroute';
import Notfound from './pages/Notfound';

const App = () => {
  
  return (
    <>
    <BrowserRouter>

    <Routes>
      <Route path='/' element={
        <Protectedroute>
           <Home/>
        </Protectedroute>
        }/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path="*" element={<Notfound/>} />

    </Routes>
    
    
    </BrowserRouter>
   <ToastContainer />

    </>
  )
}

export default App