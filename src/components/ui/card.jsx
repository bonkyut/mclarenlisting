import React from 'react';

const Card = ({ icon, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-gradient-to-br from-black via-gray-900 to-blue-800 border border-blue-900 p-8 rounded-2xl shadow-lg hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
    >
      {/* Icon */}
      <div className="text-5xl mb-4 text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-all duration-300">
        {icon}
      </div>

      {/* Title */}
      <h4 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-300 transition-colors duration-300">
        {title}
      </h4>

      {/* Description */}
      <p className="text-gray-300 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default Card;
