import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  return (
  <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md m-auto mt-10">
  <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
    Create an Account
  </h2>
  <form>
    <div className="mb-4">
      <label className="block text-gray-700">Full Name</label>
      <input
        type="text"
        placeholder="Your name"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        required=""
      />
    </div>
    <div className="mb-4">
      <label className="block text-gray-700">Email Address</label>
      <input
        type="email"
        placeholder="you@example.com"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        required=""
      />
    </div>
    <div className="mb-4">
      <label className="block text-gray-700">Password</label>
      <input
        type="password"
        placeholder="********"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        required=""
      />
    </div>
    <div className="mb-6">
      <label className="block text-gray-700">Confirm Password</label>
      <input
        type="password"
        placeholder="********"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        required=""
      />
    </div>
    <button
      type="submit"
      className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition duration-300 "
    >
      Sign Up
    </button>
  </form>
  <p className="text-sm text-center text-gray-600 mt-4">
    Already have an account?{" "}
    <Link to="/login" href="#" className="text-blue-500 hover:underline">
      Login
    </Link>
  </p>
</div>

  )
}

export default SignUp