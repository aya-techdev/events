import { useState } from "react";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Admin from "./pages/Admin";
import img1 from "./img/music1.png";
import img2 from "./img/art1.png";

function App() {
  const [page, setPage] = useState("home");

  const [user, setUser] = useState(null);

  const [events, setEvents] = useState(() => {
  const saved = localStorage.getItem("events");
  return saved ? JSON.parse(saved) : [
    { id: 1, title: "Music Festival", image: img1, date: "12 May 2026", place: "Algiers" },
    { id: 2, title: "Art Expo", image: img2, date: "20 June 2026", place: "Oran" }
  ];
});

    useEffect(() => {
  localStorage.setItem("events", JSON.stringify(events));
}, [events]);

  return (
    <>
      <Navbar setPage={setPage} />  

     {page === "home" && <Home events={events} user={user} />}

      {page === "signin" && (
        <SignIn setPage={setPage} setUser={setUser} />
      )}

      {page === "signup" && (
        <SignUp setPage={setPage} />
      )}

      {page === "admin" && (
  <Admin events={events} setEvents={setEvents} />
)}
    </>
  );
}

export default App;