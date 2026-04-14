import "../styles/Home.css";
import EventCard from "../components/EventCard";

function Home({ events , user}) {
  return (
    <div>
      <h4 className="Have">DISCOVER · EXPLORE · ATTEND</h4>

      {user && <h3 className="welcom-home">Welcome {user.username} </h3>}

      <div className="row">
        <div className="what-div">
          <h1 className="playfair" style={{ textAlign: "center" }}>
            What’s <i style={{ color: "#EC4899" }}>happening</i> around you ?
          </h1>
        </div>
      </div>

      <p id="home-find">find your event .....</p>

      

      <div id="btn-grp" className="lab">
        <input type="checkbox" id="all" name="btns" value="all" />
        <label htmlFor="all" className="button-style">all</label>

        <input type="checkbox" id="art" name="btns" value="art" />
        <label htmlFor="art" className="button-style">art</label>

        <input type="checkbox" id="sport" name="btns" value="sport" />
        <label htmlFor="sport" className="button-style">sport</label>

        <input type="checkbox" id="tech" name="btns" value="tech" />
        <label htmlFor="tech" className="button-style">tech</label>

        <input type="checkbox" id="music" name="btns" value="music" />
        <label htmlFor="music" className="button-style">music</label>
      </div>

<div className="searchbar">
        <input className="search-input" placeholder=" search event , places...." />
      </div>



     <div className="row-events">
  <h2 className="events-title">Events</h2>

  <div className="events-container">
    {events?.map((event) => (
      <EventCard
  key={event.id}
  title={event.title}
  image={event.image}
  date={event.date}
  place={event.place}
/>
    ))}
  </div>
</div>
    </div>
  );
}

export default Home;