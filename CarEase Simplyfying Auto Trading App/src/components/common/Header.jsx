import React, { useEffect, useState } from 'react'
import { RiMenu3Fill } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { Link, useNavigate } from 'react-router-dom';
import { authData } from '@/context/AuthContext';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {user,logOut} = authData();
  const navigate = useNavigate();
  const LogOut = (e) => {
    e.preventDefault();
    const isLogOut = logOut();
    if(isLogOut){
      navigate("/login");
    }else{
      alert("Error in Logging Out");
    }
  }

  return (
    <section className='sticky border-b border-gray-300  top-0 z-50 bg-white'>
        <div className='container mx-auto md:h-14 px-4 py-2 flex justify-between items-center'>
            <div className='text-2xl font-bold inset-0'>
                <Link to="/"><img src="/CarEase.png" alt=""  className='md:w-30 md:h-14 w-40 h-16  rounded-full object-cover'/></Link>
            </div>
            <div className='space-x-6 hidden md:flex items-center'>
              <Link to="/dashboard" className='text-md font-semibold hover:text-emerald-700'>Dashoard</Link>
              <Link to="#" className='text-md font-semibold hover:text-emerald-700'>About Us</Link>
              <Link to="#" className='text-md font-semibold hover:text-emerald-700'>Contact</Link>

            </div>
            <div className='space-x-4 text-center justify-center items-center md:flex'>
              {
                user?(
                  <>
                    <Link to={`/dashboard/${user?._id}`} className='px-4 py-2 border border-gray-400 bg-red-900 text-white  rounded hidden md:flex hover:bg-white hover:text-black hover:border-red-950 transition'>Want to become Seller</Link>
                    <button onClick={LogOut} className='px-4 py-2 border border-gray-400 bg-red-900 text-white  rounded hidden md:flex hover:bg-white hover:text-black hover:border-red-950 transition'>LogOut</button>
                  </>
                
                ):
                <Link to="/Login" className='px-4 py-2 bg-red-900 text-white border hover:border-red-700 hover:text-black font-semibold hover:bg-white rounded hidden md:flex transition'>Login</Link>
              }
              <button className={`md:hidden p-2 border border-gray-400 rounded ${isMenuOpen? "hidden": "block"}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <RiMenu3Fill size={20}/>
              </button>
            </div>
        </div>

        {
          isMenuOpen && (
            <div className={` md:hidden w-[70%] h-screen top-0 fixed left-0 border-r px-2 bg-white transform transition-transform ease-in-out duration-500 ${isMenuOpen? 'translate-x-0' : '-translate-x-full'}`}>
              <div>
                <button className=' absolute top-2 right-4 rounded mt-4 hover:bg-red-700 hover:text-white transition' onClick={() => setIsMenuOpen(false)}><IoCloseSharp className='w-6 h-6'/></button>
              </div>
              <div className='flex justify-between items-center py-4
              '>
                <img src="/public/CarEase.png" alt="" srcset="" className='w-70 h-50 object-cover rounded-full'/>

              </div>
              <div className='space-y-3 flex flex-col mt-4'>
                <Link to="#" className='inline px-4 py-2 border-b border-gray-300 hover:bg-gray-200 transition'>Want to become Seller</Link>
                <Link to="#" className=' px-4 py-2 bg-red-700 rounded-sm inline border-b border-gray-300 hover:bg-gray-200 transition'>Login</Link>
              </div>
            </div>
          )
        }
    </section>
  )
}

export default Header