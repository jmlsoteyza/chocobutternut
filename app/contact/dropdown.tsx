'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ServiceDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('');

  const options = [
    'Landing Page',
    'Business websites',
    'Portfolio site',
    'Fix or redesign',
    'Web app',
    'Something else'
  ];

  return (
    <div className="relative flex flex-col">
      <label className="text-xs font-medium tracking-tight text-white/80 uppercase">
        What do you want to build?
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="text-text-highlight mt-2 flex w-full items-center justify-between rounded-md border border-[#3A3A42] px-4 py-3 text-left text-sm focus:border-white/86"
      >
        <span className={selected ? '' : 'text-[#8A8A92]'}>
          {selected || 'Select a service'}
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-100 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-border-line absolute top-full z-100 mt-2 w-full rounded-md border bg-[#111] p-1 shadow-lg">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
              className="text-text-primary hover:text-text-highlight w-full rounded px-3 py-3 text-left text-sm transition-colors hover:bg-white/3"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
