import { authData } from '@/context/AuthContext'
import React from 'react'
import { Link } from 'react-router-dom';

const Slider = () => {
  const {user} = authData();
  return (
    <div className={`md:w-1/5 h-screen overflow-hidden scroll-auto border shadow-lg `}>
      <div className='flex space-x-2 p-5 items-center'>
        <Link to={`/dashboard/${user?._id}`}><img src="/CarEase.png" alt="" className='w-50 h-20 object-cover'/></Link>
      </div>
      <div className='md:py-5'>
        <ul className='space-y-4'>
          <Link to={`/dashboard/${user?._id}/listing`}><li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>My Listings</li></Link>
          <Link to={`/dashboard/${user?._id}/add-listing`}><li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>Add New Listing</li></Link>
          <Link to={`/dashboard/${user?._id}/messages`}><li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>Messages</li></Link>
          <Link to={`/dashboard/${user?._id}/profile-settings`}><li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>Profile Settings</li></Link>
          <Link to={`/dashboard/${user?._id}/sales-analytics`}><li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>Sales Analytics</li></Link>
          <Link to={`/dashboard/${user?._id}/payment-history`}><li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>Payment History</li></Link>
          <li className='hover:bg-red-700 hover:text-white p-2 px-5 rounded cursor-pointer hover:scale-95 font-semibold'>Support</li>
        </ul>
      </div>
    </div>
  )
}

export default Slider