import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useLoaderData, useParams } from "react-router";

const EventDetails = () => {
  const data = useLoaderData();
  const { eventId } = useParams();
  const event = data.find((item) => item.id === Number(eventId));
  window.scrollTo({ top: 0, behavior: "smooth" });
  const [isBannerLoaded, setIsBannerLoaded] = useState(false);
  //   console.log(data, eventId, event);
  return (
    <>
      <figure className="blockContainer relative rounded-xl overflow-hidden mb-10">
        <div
          className={`${
            isBannerLoaded && "hidden"
          } absolute inset-0 skeleton w-full h-full`}
        ></div>
        <img
          src={event.thumbnail}
          className="absolute w-full h-full bg-cover bg-center blur-md -z-10"
        />
        <img
          src={event.thumbnail}
          alt={event.name}
          onLoad={() => setIsBannerLoaded(true)}
          className="w-full h-120 object-contain"
        />
      </figure>
      <div className="blockContainer mb-9">
        <h1 className="text-3xl font-bold mt-5">{event.name}</h1>
        <p className="text-gray-500 font-bold mt-2">
          Entry Fee: {event.entryFee}TK
        </p>
        <div className="mt-12">
          <h2 className="text-2xl font-semibold">Date & Location</h2>
          <div className="flex gap-3 items-center mt-2">
            <FaCalendarAlt size={20} />
            <p className="text-gray-500 text-lg">
              {new Date(event.date).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="flex gap-3 items-center mt-2">
            <FaLocationDot size={20} />
            <p className="text-gray-500 text-lg">{event.location}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mt-12">About the event</h2>
            <p className="text-gray-500 mt-2">{event.description}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EventDetails;
