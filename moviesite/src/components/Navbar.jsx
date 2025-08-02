import React from 'react'
import Logo from '../movieroll1.jpg'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='flex border items-center pl-4 pt-2 space-x-4 '>
        <img className='w-16' src={Logo} alt="" />

        <Link to="/" className='text-xl text-blue-600 hover:text-blue-800 font-medium'>Movie</Link>
        <Link to="/Watchlist" className='text-xl text-blue-600 hover:text-blue-800 font-medium'>Watchlist</Link>
    </div>
  )
}

export default Navbar