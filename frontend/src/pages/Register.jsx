import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';



const Register = () => {
  
  const [details,setDetails]=useState({
      name:'',
      email:'',
      dob:'',
      password:''
  })
  const navigate = useNavigate();

  const validator=()=>{
    const {name,email,password}=details;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!name || name.trim().length <2){
     toast.error("Name must be greater than 2 characters");
     return false;
    }
    if(!email || !emailRegex.test(email)){
      toast.error('Please enter a valid email');
      return false;
    }
    if(!password || password.length <6){
      toast.error("password must be at least 6 characters length");
      return false;
    }
    return true;

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("details are",details);
      if(!validator()){
        return
      }
      const res = await axios.post('http://localhost:3000/api/register', details);
      if(res.status===400){
        return toast.info(res.data.message)
      }
      if(res.status===201){
        navigate('/login');
        toast.success(res.data.message);
        setDetails({
        name:'',
        email:'',
        dob:'',
        password:''
  })
      }

    
    } catch (error) {
       if(error.response){
        if (error.response.status === 400) {
        toast.warning(error.response.data.message);
      }else if(error.response.status === 500)
      toast.error(error.response.data);
      else{
        toast.error("An unaccepted error occured")
      }
      }
    }
  };

  return (
   
    <div className=" vh-100" style={{
    backgroundImage: 'linear-gradient(to bottom, #31d8eeff, #feb47b)'
  }}>
      <div className="row justify-content-center align-items-center vh-100">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Register</h2>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={details.name}
                    onChange={(e) => setDetails({...details,name:e.target.value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="dob" className="form-label">Date of Birth</label>
                  <input
                    type="date"
                    className="form-control"
                    id="dob"
                     value={details.dob}
                    onChange={(e) => setDetails({...details,dob:e.target.value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    className="form-control"
                    id="email"
                     value={details.email}
                    onChange={(e) => setDetails({...details,email:e.target.value})}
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
                  <button type="submit" className="btn btn-success w-25">Register</button>
                </div>
              </form>
              <p className="text-center mt-3">
                Already have an account? <Link to="/login" style={{textDecoration:'none'}}>Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;