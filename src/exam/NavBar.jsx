import React from "react";
import { Link, Routes, Route } from "react-router-dom";

import Home from "./Home"
import Registration from "./Registration"
import APIDemo from "./APIdemo"
import Display from "./Display"




function NavBar() {

  return (
    <div>

      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/registration">Registration</Link> | 
        <Link to="/display">Display</Link> | 
        <Link to="/api">API Demo</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/registration" element={<Registration/>}/>
        <Route path="/display" element={<Display/>}/>
        <Route path="/api" element={<APIDemo/>}/>
      </Routes>

    </div>
  );
}

export default NavBar;