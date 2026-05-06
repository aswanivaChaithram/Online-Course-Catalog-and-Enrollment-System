import React, { useState } from 'react'
import cross_icon from '../assets/cross_icon.png'

const Login = ({ setShowLogin }) => {

  const [currentState, setCurrentState] = useState("Login");

  return (
    <div className="fixed inset-0 z-50 w-full h-full bg-black/60 grid">
      
      <form className="place-self-center w-[max(23vw,330px)] bg-white text-gray-500 
      flex flex-col gap-6 p-6 rounded-lg text-sm">

        <div className="flex justify-between items-center text-black">
          <h2 className="text-lg font-semibold">{currentState}</h2>
          <img onClick={() => setShowLogin(false)}
            src={cross_icon} alt="" className="w-4 cursor-pointer"/>
        </div>

        <div className="flex flex-col gap-5">
          {currentState === "Sign Up" && (
            <input type="text" placeholder="Your name" required
              className="outline-none border border-gray-300 p-2 rounded"/>
          )}

          <input type="email" placeholder="Your email" required
            className="outline-none border border-gray-300 p-2 rounded"/>

          <input type="password" placeholder="Password" required
            className="outline-none border border-gray-300 p-2 rounded"/>
        </div>

        {/* Button */}
        <button className="border-none p-2 rounded text-white bg-[#212e80] text-sm cursor-pointer hover:opacity-90 transition">
          {currentState === "Sign Up" ? "Create account" : "Login"}
        </button>

        {/* Condition */}
        <div className="flex items-start gap-2 -mt-3">
          <input type="checkbox" required className="mt-1" />
          <p className="text-xs">
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>

        {/* Toggle */}
        {currentState === "Login" ? (
          <p className="text-sm">
            Create a new account?{" "}
            <span
              onClick={() => setCurrentState("Sign Up")}
              className="text-[#212e80] font-medium cursor-pointer"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-sm">
            Already have an account?{" "}
            <span
              onClick={() => setCurrentState("Login")}
              className="text-[#212e80] font-medium cursor-pointer"
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  )
}

export default Login