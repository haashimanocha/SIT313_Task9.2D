
import Button from "./Button";
import Input from "./Input";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserDoc, loginwithemailandpassword } from "./utils/firebase";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "./utils/firebase"; 
import './Login.css';

function Login() {
  const navigate = useNavigate();

  let [contact, setcontact] = useState({
    email: '',
    password: ''
  });

  const { email, password } = contact;

  async function loginuser() {
    try {
      const { user } = await loginwithemailandpassword(email, password);
      console.log("Login successful", user);
      navigate("/");
    } catch (error) {
      console.log("Error in login", error.message);
      console.log("Error code:", error.code);

      if (error.code === 'auth/invalid-email') {
        alert("Invalid email format");
      } else if (error.code === 'auth/invalid-credential') {
        alert("Invalid email or password - Account does not exist or wrong password");
      } else {
        alert("Login failed: " + error.message);
      }
    }
  }


  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Google login successful", user);
      await createUserDoc(user); 
      navigate("/");
    } catch (error) {
      console.log("Error in Google login:", error.message);
      alert("Google login failed: " + error.message);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setcontact((preValue) => ({
      ...preValue,
      [name]: value
    }));
  }

  return (
    <div className="head1">
      <h1>Login to your account</h1>
      <h3>Your email</h3>
      <Input
        name='email'
        type="email"
        placeholder="email"
        onChange={handleChange}
      />
      <br /><br />
      <h3>Your password</h3>
      <Input
        name='password'
        type="password"
        placeholder="password"
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={loginuser} type='submit'>
        Login
      </button>
      <br /><br />


      <button onClick={loginWithGoogle} className="google-btn">
        Continue with Google
      </button>

      <br /><br />
      <div className="s">
        <Link to='/Signup'>Signup</Link>
      </div>
    </div>
  );
}

export default Login;
