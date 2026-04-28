import React from 'react';

const Filter = ({ filter, setFilter }) => {
  const options = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex justify-center items-center space-x-1 p-1 bg-gray-100 dark:bg-gray-800/50 rounded-xl mb-6 w-fit mx-auto shadow-inner">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => setFilter(option.value)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            filter === option.value
              ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default Filter;
