import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ className, children, border = true, hover = false }) => {
  return (
    <div
      className={twMerge(
        'rounded bg-surface p-4',
        border && 'border border-panel',
        hover && 'hover:border-slate-700 cursor-pointer transition-all',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
