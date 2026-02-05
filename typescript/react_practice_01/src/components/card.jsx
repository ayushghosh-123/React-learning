import { Bookmark } from "lucide-react";

const Card = ({ value, user, role, bio, image }) => {
  return (
    <div className="parent flex justify-center items-center bg-black p-4">
      <div
        className="card w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg 
                   bg-white rounded-2xl shadow-xl p-6 flex flex-col justify-between 
                   transition-transform duration-500 hover:scale-105 
                   hover:shadow-indigo-400/40"
      >
        {/* Header Section */}
        <div className="w-full flex items-center justify-between mb-4">
          <img
            src={image}
            alt="Profile"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover 
                       hover:scale-110 transition-transform duration-500"
          />
          <button
            className="px-3 sm:px-4 py-2 bg-blue-500 text-white text-sm sm:text-base 
                       font-semibold rounded-lg flex items-center gap-1 hover:bg-blue-600"
          >
            <Bookmark size={18} strokeWidth={1.5} />
            {value}
          </button>
        </div>

        {/* Text Section */}
        <div className="flex-1">
          <h2
            className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 
                       text-left leading-tight"
          >
            {user}
          </h2>
          <p className="text-indigo-500 font-semibold text-sm sm:text-base mb-2 text-left">
            {role}
          </p>
          <p
            className="text-gray-600 text-left text-sm sm:text-base mb-4 
                       leading-relaxed"
          >
            {bio}
          </p>
        </div>

        {/* Button */}
        <button
          className="w-full py-2 sm:py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white 
                     font-semibold rounded-xl hover:from-purple-500 hover:to-indigo-500 
                     transition duration-300 focus:outline-none focus:ring-4 
                     focus:ring-indigo-300 text-sm sm:text-base"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default Card;
