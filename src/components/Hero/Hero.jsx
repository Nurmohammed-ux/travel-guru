// components/Hero.jsx
// import bg from "../assets/bg.jpg";
import { FaArrowRight } from "react-icons/fa";
import DestinationCard from "../DestinatonCard/DestinationCard";
import { Link, useOutletContext } from "react-router";

const Hero = () => {
  const { places, active, setActive } = useOutletContext();
  // console.log(places);

  const visiblePlaces = [
    places[active % places.length],
    places[(active + 1) % places.length],
    places[(active + 2) % places.length],
  ];

  const activePlace = places[active];
  const { id } = activePlace;

  const handleNext = () => {
    setActive((prev) => (prev + 1) % places.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? places.length - 1 : prev - 1));
  };

  return (
    <div className="mt-12 md:mt-37.5 bg-cover bg-center relative flex items-center">
      {/* Content */}
      <div className="relative z-10 w-full pb-16  grid lg:grid-cols-12 gap-8 lg:gap-16 items-center justify-between">
        {/* LEFT TEXT */}
        <div className="text-white lg:col-span-5 pl-6 md:pl-0">
          <h1 className="text-5xl font-bold mb-4">{activePlace?.name}</h1>

          <p className="text-gray-200 mb-8 text-lg">
            {activePlace?.description.slice(0, 150)}...
          </p>

          <Link
            to={`/booking/${id}`}
            className="btn w-fit bg-[#F9A51A] hover:bg-white text-black  border-none hover:border-[#F9A51A] hover:border px-8 py-3 rounded-md font-bold flex items-center gap-2 transition-all duration-300"
          >
            Booking <FaArrowRight size={18} />
          </Link>
        </div>

        {/* RIGHT CARDS */}
        <div className="lg:col-span-7 mt-6 lg:mt-0 overflow-hidden px-6 py-6">
          <div className="flex gap-6 transition-all duration-500 items-center">
            {visiblePlaces.map((place, index) => (
              <DestinationCard
                key={index}
                image={place.image}
                title={place.name}
                active={index === 0}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Slider buttons */}
      <div className="absolute bottom-6 md:bottom-0 lg:-bottom-25 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        <button
          onClick={handlePrev}
          className="w-10 h-10 bg-white rounded-full"
        >
          ❮
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 bg-white rounded-full"
        >
          ❯
        </button>
      </div>
    </div>
  );
};

export default Hero;
