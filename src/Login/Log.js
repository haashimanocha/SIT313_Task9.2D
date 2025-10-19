import { Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Home from "../Homepage/Home.js";

function Log() {
  return (
    <div className="App">

      <Routes>
      <Route path ='/' element ={<Login />} >

      <Route index element ={<Home />} />
      <Route path  = '/login' element = {<Login />} />

      </Route>

      </Routes>
  
      </div>
  );
}

export default Log;
