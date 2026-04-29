const DestinationCard = ({ image, title, active }) => {
  return (
    <div
      className={`relative w-56 lg:w-70 h-80 lg:h-100 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 shrink-0
  ${active ? "border-4 border-[#F9A51A] scale-102" : "opacity-80 hover:opacity-100"}`}
    >
      <img src={image} alt={title} className="w-full h-full object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />

      {/* Title */}
      <h2 className="absolute bottom-4 left-4 text-white text-xl font-bold">
        {title}
      </h2>
    </div>
  );
};

export default DestinationCard;
