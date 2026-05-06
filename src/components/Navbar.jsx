import React from "react";
import logo from "../assets/logo.png";

const Navbar = ({ setShowLogin }) => {
  return (
    <nav className="w-full fixed top-0 left-0 z-10 flex items-center justify-between 
    md:px-[10%] px-[5%] py-3 text-white">
      
      {/* Left side */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="logo" className="w-8 md:w-10" />

        <h1 className="text-xl md:text-2xl font-bold">
          Ikaansh Edutech
        </h1>
      </div>

      {/* Right side */}
      <button onClick={() => setShowLogin(true)}
       className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 
       transition cursor-pointer">
        Login
      </button>

    </nav>
  );
};

export default Navbar;