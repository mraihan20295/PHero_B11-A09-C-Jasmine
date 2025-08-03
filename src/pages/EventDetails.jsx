import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useLoaderData, useParams } from "react-router";

const EventDetails = () => {
  const data = useLoaderData();
  const { eventId } = useParams();
  const event = data.find((item) => item.id === Number(eventId));
  document.title = `${event.name} | EventIndex`;
  window.scrollTo({ top: 0, behavior: "smooth" });
  const [isBannerLoaded, setIsBannerLoaded] = useState(false);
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
      <div className="blockContainer mb-24">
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
          <form className="mt-12" action="">
            <h2 className="font-semibold text-2xl mb-4">Join Us</h2>
            <fieldset className="fieldset mb-2">
              <input
                type="text"
                className="input"
                placeholder="Type your name"
              />
            </fieldset>
            <label className="input validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="mail@site.com" required />
            </label>
            <div className="validator-hint hidden">
              Enter valid email address
            </div>
            <input
              type="submit"
              className="btn btn-neutral block mt-4"
              value="Reserve a seat"
            />
          </form>
        </div>
      </div>
    </>
  );
};

export default EventDetails;
