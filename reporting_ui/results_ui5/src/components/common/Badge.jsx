import React from 'react';

const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-[#F3F4F6] text-[#4B5563]',
    primary: 'bg-[#FFF4F0] text-[#F24A1D]',
    success: 'bg-[#F0FDF4] text-[#15803D]',
    info: 'bg-[#EFF6FF] text-[#1D4ED8]'
  };

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-sm font-normal ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;

