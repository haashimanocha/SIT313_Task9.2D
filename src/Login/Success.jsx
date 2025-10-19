import React from "react";
import { Link } from "react-router-dom";
import './Signout.css';

function Success() {
  return (
    <div className="signout-success">
      <h2>You have been successfully logged out!</h2>
      <p>Thank you for visiting 😊</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Success;
