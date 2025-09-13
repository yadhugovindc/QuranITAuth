import React, { useContext } from 'react';
import {Appcontext} from '../contextAPI/AppContext'


const Home = () => {
  const data=JSON.parse(localStorage.getItem("userdata"))

   const {setIsAuth}=useContext(Appcontext);
  const logout=()=>{
    localStorage.removeItem('userdata');
    localStorage.removeItem('tokendata');
    setIsAuth(false);
  }

  const people = [
    { name: 'Aarav Sharma', place: 'Delhi', job: 'Software Engineer' },
    { name: 'Meera Nair', place: 'Kochi', job: 'UX Designer' },
    { name: 'Ravi Patel', place: 'Ahmedabad', job: 'Data Analyst' },
    { name: 'Sneha Reddy', place: 'Hyderabad', job: 'Marketing Manager' },
  ];

  return (
    <div className="container mt-5">
      <div className='d-flex justify-content-between'>
               <h2 className="mb-4">Team Directory</h2>
              <h3>Hi....{data.name}</h3>
              <button className='btn btn-info h-50' onClick={logout}>Logout</button>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Place</th>
            <th>Job</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person, index) => (
            <tr key={index}>
              <td>{person.name}</td>
              <td>{person.place}</td>
              <td>{person.job}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
