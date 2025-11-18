import React from 'react';

const PrimaryButton = ({ text, onClick, type = 'primary' }) => {
  const baseClasses =
    'font-semibold text-lg px-6 py-2.5 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105';
  let buttonClasses = '';

  switch (type) {
    case 'secondary':
      buttonClasses =
        'bg-gray-900 text-orange-400 border border-orange-600 hover:bg-gray-800 hover:text-white shadow-md';
      break;

    case 'outline':
      buttonClasses =
        'bg-transparent text-orange-400 border border-orange-500 hover:bg-orange-600 hover:text-white transition-all duration-300';
      break;

    case 'primary':
    default:
      buttonClasses =
        'bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white shadow-orange-500/40 shadow-xl hover:shadow-orange-400/60 hover:-translate-y-0.5';
      break;
  }

  return (
    <button className={`${baseClasses} ${buttonClasses}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default PrimaryButton;
