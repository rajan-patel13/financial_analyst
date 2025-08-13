import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-transparent">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <div className="bg-green-400 w-6 h-6 rounded-sm"></div>
        <span className="text-white font-semibold text-lg">Finansi</span>
      </div>

      {/* Menu */}
      <ul className="hidden md:flex space-x-8 text-gray-200 text-sm">
        <li className="cursor-pointer hover:text-white">Products</li>
        <li className="cursor-pointer hover:text-white">Solutions</li>
        <li className="cursor-pointer hover:text-white">Developers</li>
        <li className="cursor-pointer hover:text-white">Resources</li>
        <li className="cursor-pointer hover:text-white">Pricing</li>
      </ul>

      {/* Sign In */}
      <button className="bg-gray-800 text-gray-200 px-4 py-2 rounded-full hover:bg-gray-700">
        Sign In
      </button>
    </nav>
  );
};

export default Navbar;
