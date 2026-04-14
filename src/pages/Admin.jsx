import { useState } from "react";
import "../styles/Admin.css";
import EventCard from "../components/EventCard";

function Admin({ events, setEvents }) {

  const [title, setTitle] = useState("");
  const [image, setImage] = useState(null);
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");

  const handleAdd = () => {
    if (!title || !image || !date || !place) {
      alert("Fill all fields");
      return;
    }

    const imageURL = URL.createObjectURL(image);

    const newEvent = {
      id: Date.now(),
      title,
      image: imageURL,
      date,
      place
    };

    setEvents([...events, newEvent]);

    
    setTitle("");
    setImage(null);
    setDate("");
    setPlace("");
  };

  const handleDelete = (id) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  return (
    <div className="admin-container">
      <h1 id="adminh1">Admin Page</h1>

      
      <div className="form">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <input
          type="date"
          
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Place"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
        />

        <button onClick={handleAdd}>Add Event</button>
      </div>


     <div className="events">
  {events.map((e) => (
    <div key={e.id} className="admin-event-card">
      <EventCard 
        title={e.title}
        image={e.image}
        date={e.date}
        place={e.place}
      />
   <div className="delete-btn">
      <button  onClick={() => handleDelete(e.id)}>
        Delete
      </button>
        </div>
    </div>
  ))}
</div>
 
    </div>
  );
}

export default Admin;