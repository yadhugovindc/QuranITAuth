import React, { useContext, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {Appcontext} from '../contextAPI/AppContext'




const Login = () => {

  const {setIsAuth}=useContext(Appcontext);

  const navigate=useNavigate()
   const [details,setDetails]=useState({
      name:'',
      password:''
    })

    const validator=()=>{
        const {name,password}=details;
        if(!name || name.trim().length <2){
             toast.error("Name must be greater than 2 characters");
             return false;
            }
        if(!password || password.length <6){
          toast.error("password must be at least 6 characters length");
          return false;
        }
        return true;
    
      }
   
    const handleSubmit=async(e)=>{
        e.preventDefault();
        if(!validator()){
            return
          }
        try {
          
       console.log("details are",details); 
       const res = await axios.post('http://localhost:3000/api/login', details);
       if(res.status===200){
        toast.success(res.data.message);
        setDetails({
          name:'',
          password:''
        })
        console.log(res.data);
        
        localStorage.setItem('tokendata',res.data.jwt_token);
        localStorage.setItem('userdata',JSON.stringify(res.data.user_data))
        setIsAuth(true);
        navigate('/');
       }
       
        } catch (err) {
        if(err.response){
        if(err.response.status===400){
          toast.error(err.response.data.message)
        }else if(err.response.status===500){
          toast.error(err.response.data.message)
        }
        else{
          toast.error("something went wrong")
        }
      }else{
        toast.error('network error')
      }
          
        }

    }
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Login</h2>
              
              <form onSubmit={handleSubmit}>
            
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Username</label>
                  <input
                    className="form-control"
                    id="name"
                     value={details.name}
                    onChange={(e) => setDetails({...details,name:e.target.value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                   value={details.password}
                    onChange={(e) => setDetails({...details,password:e.target.value})}
                    required
                  />
                </div>
                <div className="d-flex justify-content-center">
                  <button type="submit" className="btn btn-success w-25">Login</button>
                </div>
              </form>
              <p className="text-center mt-3">
                Don't have an account? <Link to="/register" style={{textDecoration:'none'}}>Register</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login