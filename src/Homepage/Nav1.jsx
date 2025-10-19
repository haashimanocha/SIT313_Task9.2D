
import React, { useState } from "react";
import "./Nav1.css";

function Nav1() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      setMessage("Please enter a valid email!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (data.success) {
        setMessage("✅ Welcome email sent!");
        setEmail("");
      } else {
        setMessage("❌ Something went wrong.");
      }
    } catch (error) {
      setMessage("⚠️ Server error. Try again later.");
    }
  };

  return (
    <nav className="navbar0">
      <div className="main0">
        <div>SIGN UP FOR DAILY INSIDER</div>
      </div>

      <div className="search0">
        <input
          type="text"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="class0" onClick={handleSubscribe}>
        <p className="s0">Subscribe</p>
      </div>

      {message && <p>{message}</p>}
    </nav>
  );
}

export default Nav1;
