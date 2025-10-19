
import { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
import Input from "./Input";
import { signupwithemailandpassword, createUserDoc } from "./utils/firebase";
import './Signup.css';

function Signup() {
  const [contact, setContact] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const { displayName, email, password, confirmPassword } = contact;
    const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact(prev => ({ ...prev, [name]: value }));
  };

  const usersignup = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const { user } = await signupwithemailandpassword(email, password);
      await createUserDoc(user, { displayName });
      alert("Signup successful!");
      navigate("/login"); 
    } catch (error) {
      console.error("Signup error:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="head3">
       <h2>Create a DEV@Deakin Account</h2>
      <Input
        name="displayName" type="text" placeholder="Name" value={displayName}
        onChange={handleChange}
      />
      <br /><br />
      <Input
        name="email"
        type="email"
        placeholder="Email"
        value={email}
        onChange={handleChange}
      />
      <br /><br />
      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={handleChange}
      />
      <br /><br />
      <Input
        name="confirmPassword"
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={handleChange}
      />
      <br /><br />
      

      <button onClick={usersignup} type="button">Sign Up</button>
      <br /><br />

      <div className="s1">
      <Link to="/login">Login</Link>
      </div>
    </div>
  );
}

export default Signup;
