import { FaLongArrowAltLeft } from "react-icons/fa";
import { Link, useOutletContext } from "react-router";

const Booking = () => {
  const { places, active } = useOutletContext();
  const activePlace = places[active];
  const { name, description } = activePlace;
  // console.log(activePlace, places);

  return (
    <div className="relative md:px-10 lg:px-0 pt-16 lg:pt-40 pb-6">
      <div className="z-10 w-full mb-10 lg:mb-0 flex flex-col lg:flex-row justify-between items-center">
        {/* LEFT TEXT */}
        <div className="text-white max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase">{name}</h1>
          <p className="text-gray-200 text-lg leading-8">{description}</p>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white rounded-lg p-6 md:p-10 w-full max-w-lg mt-12 lg:mt-0">
          {/* Origin */}
          <div className="mb-4">
            <label className="text-sm text-gray-500">Origin</label>
            <input
              className="w-full mt-1 p-2 bg-gray-100 rounded"
              defaultValue="Dhaka"
            />
          </div>

          {/* Destination */}
          <div className="mb-4">
            <label className="text-sm text-gray-500">Destination</label>
            <input
              className="w-full mt-1 p-2 bg-gray-100 rounded"
              value={name}
              readOnly
            />
          </div>

          {/* Dates */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full">
              <label className="text-sm text-gray-500">From</label>
              <input
                type="date"
                className="w-full mt-1 p-2 bg-gray-100 rounded"
              />
            </div>

            <div className="w-full">
              <label className="text-sm text-gray-500">To</label>
              <input
                type="date"
                className="w-full mt-1 p-2 bg-gray-100 rounded"
              />
            </div>
          </div>

          <button className="w-full bg-[#F9A51A] hover:bg-white hover:border hover:border-[#F9A51A] py-3 md:py-5 mt-3 rounded font-semibold">
            Start Booking
          </button>
        </div>
      </div>
      <Link to="/" className="absolute bottom-4 lg:top-190 md:left-21 lg:left-0 text-[#F9A51A]">
        <FaLongArrowAltLeft size={28} />
      </Link>
    </div>
  );
};

export default Booking;
