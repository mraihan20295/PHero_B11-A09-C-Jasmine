import { useLoaderData } from "react-router";
import Events from "../components/Events/Events";
import SliderHero from "../components/SliderHero";

const Home = () => {
  const events = useLoaderData();
  document.title = `EventIndex – Discover Events Near You`;
  return (
    <div className="blockContainer">
      <SliderHero />
      <Events events={events} />
    </div>
  );
};

export default Home;
