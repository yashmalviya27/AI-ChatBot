import React from 'react';

const Header = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <div className="flex items-center">
        <button className="mr-4 text-gray-400 hover:text-white">
          Back
        </button>
        <img
          src="https://via.placeholder.com/40"
          alt="Profile"
          className="rounded-full mr-2"
        />
        <h1 className="text-lg font-semibold">Contact Name</h1>
      </div>
    </div>
  );
};

export default Header;