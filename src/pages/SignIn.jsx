import { useState } from "react";
import "../styles/Auth.css";

function SignIn({ setPage, setUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

     if (email === "aya@gmail.com" && password === "aya") {
    alert("Admin login");
    setPage("admin");
    return;
  }

    if (!savedUser) {
      alert("No account found");
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      alert("Login success");
      setUser(savedUser);   
      setPage("home");      
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="auth-container">
      <form>
        <h4>Welcome to Event</h4>

        <label>Email</label>
        <input
          type="email"
          placeholder="example@email.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="button" onClick={handleLogin}>
          Login
        </button>

        <p>
          New to Event ?
          <span onClick={() => setPage("signup")} className="link">
            Create an account
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignIn;