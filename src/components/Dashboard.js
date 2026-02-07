import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './Header';

function Dashboard() {
  const [data, setData] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/dashboard', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`        
      }
    })
    .then(res => setData(res.data.message))
    .catch(() => alert("Unauthorized"));
  }, []);
  
  return (
    <div className="container mt-5">
      <Header />
      <h3>{data}</h3>
      
    </div>
  );
}

export default Dashboard;
