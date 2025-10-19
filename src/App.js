import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Homepage/Home";
import Log from "./Login/Log";
import Signup from "./Login/Signup";
import Post from "./Post/Post"
import FindQuestion from "./Post/FindQuestion";
import Signout from './Login/Signout';
import Success from './Login/Success';
import Price from './Price/Price';
function App() {
  return (
    <Router>
  <Navbar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Log />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/post" element={<Post />} />
    <Route path="/find" element={<FindQuestion />} />
    <Route path="/signout" element={<Signout />} />
<Route path="/signedout" element={<Success />} />
 <Route path="/price" element={<Price />} />
  </Routes>
</Router>

  );
}

export default App;
