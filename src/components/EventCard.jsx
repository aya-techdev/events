function EventCard({ title, image, date, place }) {  //props
  return (
    <div className="event-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      
      <p className="event-date"> {date}</p>
      <p className="event-place">{place}</p>

    </div>
  );
}

export default EventCard;