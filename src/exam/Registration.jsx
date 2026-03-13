import React, { useState } from "react"

function Registration() {

  const [dept,setDept] = useState({
    deptId:"",
    deptName:"",
    hod:"",
    totalStaff:"",
    location:""
  })

  const handleChange = (e)=>{
    setDept({...dept,[e.target.name]:e.target.value});
  }

  const handleSubmit = (e)=>{
    e.preventDefault()

    let departments = JSON.parse(localStorage.getItem("departments")) || []

    departments.push(dept)

    localStorage.setItem("departments",JSON.stringify(departments))

    alert("Department Added")

    setDept({
      deptId:"",
      deptName:"",
      hod:"",
      totalStaff:"",
      location:""
    })
  }

  return (
    <div className="page">
      <h2>Department Registration</h2>

      <form onSubmit={handleSubmit}>

        <input name="deptId" placeholder="Department ID"
        value={dept.deptId} onChange={handleChange}/><br/><br/>

        <input name="deptName" placeholder="Department Name"
        value={dept.deptName} onChange={handleChange}/><br/><br/>

        <input name="hod" placeholder="HOD"
        value={dept.hod} onChange={handleChange}/><br/><br/>

        <input name="totalStaff" placeholder="Total Staff"
        value={dept.totalStaff} onChange={handleChange}/><br/><br/>

        <input name="location" placeholder="Location"
        value={dept.location} onChange={handleChange}/><br/><br/>

        <button type="submit">Add Department</button>

      </form>
    </div>
  )
}

export default Registration