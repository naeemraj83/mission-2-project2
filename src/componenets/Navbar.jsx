import React, { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full border-b border-blue-400 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-16 relative">

          {/* Logo */}
          <h1 className="text-xl font-semibold text-gray-800">
            CS — Ticket System
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-gray-700">
            <a className="hover:text-black cursor-pointer">Home</a>
            <a className="hover:text-black cursor-pointer">FAQ</a>
            <a className="hover:text-black cursor-pointer">Changelog</a>
            <a className="hover:text-black cursor-pointer">Blog</a>
            <a className="hover:text-black cursor-pointer">Download</a>
            <a className="hover:text-black cursor-pointer">Contact</a>

            <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
              + New Ticket
            </button>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl relative z-50"
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden flex flex-col gap-4 pb-4 text-gray-700 transition-all duration-300 ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <a className="hover:text-black cursor-pointer">Home</a>
          <a className="hover:text-black cursor-pointer">FAQ</a>
          <a className="hover:text-black cursor-pointer">Changelog</a>
          <a className="hover:text-black cursor-pointer">Blog</a>
          <a className="hover:text-black cursor-pointer">Download</a>
          <a className="hover:text-black cursor-pointer">Contact</a>

          <button className="bg-purple-600 text-white px-4 py-2 rounded-md w-fit hover:bg-purple-700">
            + New Ticket
          </button>
        </div>

      </div>
    </div>
  );
};

export default Navbar;