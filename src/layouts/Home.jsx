import Navbar from "../components/Navbar/Navbar";
import bg from "../assets/Rectangle 1.png";
import { useState } from "react";
import { Outlet, useLoaderData } from "react-router";

const Home = () => {
  const [active, setActive] = useState(0);
  const places = useLoaderData();
  const activePlace = places[active];
  return (
    <div className="min-h-screen container mx-auto px-6 md:px-10 lg:px-33.75 relative">
      <div className="absolute inset-0  -z-10">
        <img
          src={activePlace?.image || bg}
          alt="Background"
          style={{ transition: "opacity 0.5s" }}
          className="w-full h-full object-cover transition-all duration-500"
        />
        {/* <img
          src={bg}
          alt={"Background"}
          className="w-full h-full object-cover"
          style={{ transition: "opacity 0.5s" }}
        /> */}
        <div className="absolute inset-0  bg-black/60"></div>
      </div>
      <header>
        <Navbar showSearch={true} darkLogo={false} />
      </header>
      <main>
        <Outlet context={{ places, active, setActive }} />
        {/* <Hero places={places} active={active} setActive={setActive} /> */}
      </main>
    </div>
  );
};

export default Home;
