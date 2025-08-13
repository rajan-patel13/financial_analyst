import React from "react";

export default function Login() {
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center px-12 lg:px-24 bg-white">
        <h1 className="text-2xl font-bold mb-2">Log in to your Account</h1>
        <p className="text-gray-500 mb-6">
          Welcome back! Select method to log in:
        </p>

        {/* Social Buttons */}
        <div className="flex gap-4 mb-6">
          <button className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-100">
            <img src="/google.svg" alt="Google" className="w-5" /> Google
          </button>
          <button className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-100">
            <img src="/facebook.svg" alt="Facebook" className="w-5" /> Facebook
          </button>
        </div>

        <div className="relative my-6">
          <hr className="border-gray-300" />
          <span className="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-gray-500 text-sm">
            or continue with email
          </span>
        </div>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg px-4 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
        />
        {/* Password Input */}
        <div className="relative mb-4">
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex justify-between items-center mb-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked />
            <span className="text-sm">Remember me</span>
          </label>
          <a href="#" className="text-sm text-blue-500">
            Forgot Password?
          </a>
        </div>

        {/* Login Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Log in
        </button>

        {/* Signup Link */}
        <p className="text-sm text-gray-500 text-center mt-4">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-500">
            Create an account
          </a>
        </p>
      </div>

      {/* Right Section */}
      <div className="hidden lg:flex flex-1 bg-blue-600 items-center justify-center text-white p-12">
        <div className="text-center">
          <img src="/dashboard.svg" alt="Dashboard" className="w-64 mx-auto mb-6" />
          <h2 className="text-xl font-semibold mb-2">
            Connect with every application.
          </h2>
          <p className="text-blue-100">
            Everything you need in an easily customizable dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
