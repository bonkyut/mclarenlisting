import React from 'react';

const PrimaryButton = ({ text, onClick, type = 'primary' }) => {
  let baseClasses =
    'font-semibold text-lg px-6 py-2.5 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105';
  let buttonClasses = '';

  switch (type) {
    case 'secondary':
      buttonClasses =
        'bg-gradient-to-r from-gray-900 to-gray-800 text-blue-400 border border-blue-600 hover:from-blue-800 hover:to-black hover:text-white shadow-md';
      break;

    case 'outline':
      buttonClasses =
        'bg-transparent text-blue-400 border border-blue-500 hover:bg-blue-900 hover:text-white transition-all duration-300';
      break;

    case 'primary':
    default:
      buttonClasses =
        'bg-gradient-to-r from-black via-blue-900 to-blue-700 text-white shadow-blue-500/40 shadow-xl hover:shadow-blue-400/60 hover:-translate-y-0.5';
      break;
  }

  return (
    <button className={`${baseClasses} ${buttonClasses}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default PrimaryButton;
