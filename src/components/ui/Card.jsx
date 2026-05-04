import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ className, children, border = true, hover = false }) => {
  return (
    <div
      className={twMerge(
        'rounded-lg bg-white p-4',
        border && 'border border-panel',
        hover && 'hover:shadow-md cursor-pointer transition-all duration-200',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
