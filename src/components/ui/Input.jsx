import React from 'react';
import { twMerge } from 'tailwind-merge';

const Input = ({ className, label, error, ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-medium text-slate-400 ml-1">
          {label}
        </label>
      )}
      <input
        className={twMerge(
          'input-field w-full',
          error && 'border-loss focus:ring-loss',
          className
        )}
        {...props}
      />
      {error && (
        <span className="text-xs text-loss ml-1">{error}</span>
      )}
    </div>
  );
};

export default Input;
