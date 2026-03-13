import React, { useEffect, useState } from "react";

function Display() {

  const [departments,setDepartments] = useState([])

  useEffect(()=>{
    let data = JSON.parse(localStorage.getItem("departments")) || []
    setDepartments(data);
  },[]);

  return (
    <div className="page">

      <h2>Registered Departments</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>HOD</th>
            <th>Total Staff</th>
            <th>Location</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((d,index)=>(
            <tr key={index}>
              <td>{d.deptId}</td>
              <td>{d.deptName}</td>
              <td>{d.hod}</td>
              <td>{d.totalStaff}</td>
              <td>{d.location}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  )
}

export default Display;