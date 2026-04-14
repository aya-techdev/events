import "../styles/Navbar.css";

function Navbar({ setPage }) {
  return (
    <div className="navbar">
      <div className="logo">EVENT</div>

      <div className="nav-right">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("signup")}>Sign Up </button>
        <button onClick={() => setPage("signin")}>Sign In </button>
        
      </div>
    </div>
  );
}

export default Navbar;