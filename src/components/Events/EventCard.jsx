import { useState } from "react";
import { Link } from "react-router";

const EventCard = ({ event }) => {
  const formattedDate = new Date(event.date)
    .toLocaleDateString("en-US", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    })
    .toUpperCase();
  const [isImgLoaded, setIsImgLoaded] = useState(false);
  return (
    <Link
      to={`/events/${event.id}/${event.name
        .replace(/\s+/g, "-")
        .toLowerCase()}`}
      className="card bg-base-100 w-full shadow-sm hover:scale-102 transition-transform duration-300"
    >
      <figure className="relative">
        <div
          className={`${
            isImgLoaded && "hidden"
          } absolute skeleton inset-0 w-full h-full rounded-none`}
        ></div>
        <img
          src={event.thumbnail}
          className="w-full h-50 object-cover"
          onLoad={() => setIsImgLoaded(true)}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{event.name}</h2>
        <p>{event.location}</p>
        <p className="text-sm text-gray-500 font-semibold">{formattedDate}</p>
        <div className="card-actions justify-end">
          <div className="badge badge-outline">{event.category}</div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
