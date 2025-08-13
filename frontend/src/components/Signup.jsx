import React from "react";

export default function Signup() {
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center px-12 lg:px-24 bg-white">
        <h1 className="text-2xl font-bold mb-2">Create an Account</h1>
        <p className="text-gray-500 mb-6">Join us and get started:</p>

        {/* Name Input */}
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border rounded-lg px-4 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg px-4 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password Input */}
        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg px-4 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Signup Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Sign Up
        </button>

        {/* Login Link */}
        <p className="text-sm text-gray-500 text-center mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-500">
            Log in
          </a>
        </p>
      </div>

      {/* Right Section */}
      <div className="hidden lg:flex flex-1 bg-blue-600 items-center justify-center text-white p-12">
        <div className="text-center">
          <img src="/signup-graphic.svg" alt="Signup" className="w-64 mx-auto mb-6" />
          <h2 className="text-xl font-semibold mb-2">
            Start your journey with us.
          </h2>
          <p className="text-blue-100">
            Access powerful tools and connect with multiple apps.
          </p>
        </div>
      </div>
    </div>
  );
}
