import EventCard from "./EventCard";

const Events = ({ events }) => {
  return (
    <div className="my-20">
      <h2 className="text-2xl font-bold">Upcoming Events</h2>
      <div className="grid grid-cols-3 gap-8 mt-4">
        {events.map((event, i) => (
          <EventCard event={event} key={i} />
        ))}
      </div>
    </div>
  );
};

export default Events;
