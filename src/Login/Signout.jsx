import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Signout.css';

function Signout() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignOut = (e) => {
    e.preventDefault();
    
    
    console.log("User signed out:", email);
    
    navigate("/signedout"); 
  };

  return (
    <div className="signout-container">
      <h2>Sign Out</h2>
      <form onSubmit={handleSignOut}>
        <input 
          type="email" 
          placeholder="Enter your email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required
        />
        <input 
          type="password" 
          placeholder="Enter your password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required
        />
        <button type="submit">Sign Out</button>
      </form>
    </div>
  );
}

export default Signout;

