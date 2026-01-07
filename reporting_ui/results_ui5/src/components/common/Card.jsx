import React from 'react';

const Card = ({ children, className = '', hover = false, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-[#E5E7EB] rounded-xl p-6 transition-all duration-150 ${
        hover ? 'hover:border-[#D1D5DB] cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;

