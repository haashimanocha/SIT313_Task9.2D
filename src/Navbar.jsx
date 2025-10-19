import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login"); 
  };


  const handlePostClick = () => {
    navigate("/post"); 
  };

    const handleHomeClick = () => {
    navigate("/"); 
  };

  const handleSignClick = () => {
    navigate("/signout"); 
  };

   const handlePriceClick = () => {
    navigate("/price"); 
  };



  return (
    <nav className="navbar111">
      <div className="main">
        <div>DEV@Deakin</div>
      </div>

      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>

       <div className="class112">
        <button onClick={handlePostClick}>Post</button>
      </div>

      <div className="class111">
        <button onClick={handleLoginClick}>Login</button>
      </div>

       <div className="class113">
        <button onClick={handleHomeClick}>Home</button>
      </div>

      <div className="class114">
        <button onClick={handleSignClick}>Sign Out</button>
      </div>

      <div className="class115">
        <button onClick={handlePriceClick}>Premium</button>
      </div>
    </nav>
  );
}

export default Navbar;
