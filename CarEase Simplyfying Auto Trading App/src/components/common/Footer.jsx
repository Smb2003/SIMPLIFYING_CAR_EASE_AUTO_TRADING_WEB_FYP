import React from 'react'

const Footer = () => {
  return (
    <section>
        <div className='border-t border-gray-300'>
            <div className='container mx-auto flex flex-col md:flex-row items-center justify-around px-4 py-6 border-b border-gray-300'>
                <div className='text-md font-sans text-center'>
                    <img src="/public/CarEase.png" alt=""  className='w-40 h-24  rounded-full object-cover'/>
                </div>
                <div>
                    <h3 className='text-lg font-semibold mb-2 text-center'>Follow Us</h3>
                    <div className='flex flex-col space-x-4 justify-center'>
                        <a href="#" className='text-gray-600 hover:text-gray-800 transition'>Facebook</a>
                        <a href="#" className='text-gray-600 hover:text-gray-800 transition'>Twitter</a>
                        <a href="#" className='text-gray-600 hover:text-gray-800 transition'>Instagram</a>
                        <a href="#" className='text-gray-600 hover:text-gray-800 transition'>LinkedIn</a>
                    </div>

                </div>

            </div>
            <div className='container mx-auto px-4 py-4 text-center text-gray-600'>
                &copy; {new Date().getFullYear()} CarEase. All rights reserved.
            </div>
        </div>

    </section>
  )
}

export default Footer