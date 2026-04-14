import "../styles/Auth.css";
import { useState } from "react";



function SignUp({ setPage }) {


   //hado states li ghadi ykhdmo f sign up form

  const [username, setUsername] = useState("");  // 3ndna valeur username nbdloha b setUsername li ghadi t3tiha l input ta3 username
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


// hadi fonction li ghadi tkhlli user ysign up w tsiftou l local storage


  const handleSignup = () => {    
  const user = { username, email, password }; //objet li fih les informations dyal user 
   if (!username || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify(user));  // kay7awel l'objet l string bach n9dro nsiftou l local storage

  alert("account created");
  setPage("signin");
    };





  return (
    <div className="auth-container">
      <form className="signupform">
        <h4>Sign Up</h4>

        <label>Username</label>
        <input type="text" placeholder="user123"
        onChange={(e) => setUsername(e.target.value)} /> 
        

        <label>Date of birth</label>
        <input type="date" />

        <label>Email</label>
        <input type="email" placeholder="example@email.com" 
        onChange={(e) => setEmail(e.target.value)}/>

        <label>Password</label>
        <input type="password" placeholder="********" 
        onChange={(e) => setPassword(e.target.value)} />

        <label>Confirm Password</label>
        <input type="password" placeholder="********" />

        <label>Gender</label>
        <div className="gender">
          <label htmlFor="male" className="gender-option"><input id="male" type="radio" name="gender" /> Male</label>
          <label htmlFor="female" className="gender-option"><input id="female" type="radio" name="gender" /> Female</label>
        </div>



        <button id="crate-button" onClick={handleSignup}>
          Create Account
        </button>

        <label className="agree" htmlFor="agree">
          <input id="agree" type="checkbox" required /> I agree to all fields
        </label>

        <p>
          Already have account?
          <span onClick={() => setPage("signin")} className="link">
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;