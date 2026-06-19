import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className='flex justify-between bg-gray-400 p-3 items-center'>
      <div className='text-xl font-bold text-red-600'>HomePage</div>

      <div className=' text-xl'>
        <Link to="/login">
          <button className='me-2 bg-blue-400 p-1 rounded hover:bg-gray-300' >Login</button>
        </Link>
        <Link to="/signUp">
          <button className='bg-blue-400 p-1 rounded hover:bg-gray-300'>SignUp</button>
        </Link>
      </div>
    </div>
  )
}

export default HomePage