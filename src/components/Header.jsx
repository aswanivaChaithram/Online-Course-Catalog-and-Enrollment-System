import React from "react";
import heroImg from "../assets/hero.png";

const Header = () => {
  return (
    <div
      className="w-full min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(8,0,58,0.7), rgba(8,0,58,0.7)), url(${heroImg})`,
      }}
    >

      <div className="relative text-center max-w-3xl px-4">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Learn In-Demand Tech Skills for a Future-Ready Career
        </h1>

        <p className="text-white mt-4 mb-6 text-lg max-w-xl mx-auto">
          Explore industry-focused courses in development, programming, databases, and AI to accelerate your career growth.
        </p>

        <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition cursor-pointer">
          Create an Account
        </button>

      </div>
    </div>
  );
};

export default Header;