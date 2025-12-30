import React, { Suspense } from 'react'
import { Link } from 'react-router-dom';

const HeroImageSlider = React.lazy(()=> import('./HeroImageSlider'));

const HeroSection = () => {
  return (
    <section>
        <div className='flex justify-around items-center h-screen'>
            <div className="md:w-[70%] w-full h-full  ">
                <div className='h-full w-full flex justify-center px-4 flex-col shadow-lg '>
                    <h1 className='text-8xl font-bold mb-4 text-shadow-black text-red-900 drop-shadow-2xl text-shadow-2xs '>Find Your Dream Car</h1>
                    <h2 className='text-4xl  mb-4 font-bold '>Buy & Sell Cars with Ease Powered by AI </h2>
                    <p className='text-lg'>CarEase connects buyers and sellers instantly, and our AI Chatbot is here 24/7 to guide you through the process</p>
                    <Link to="/dashboard" className='mt-6 px-6 py-3 bg-white font-bold text-black text-center rounded-lg border hover:bg-black  hover:font-bold hover:text-white transition duration-300'>Get Started</Link>
                </div>
            </div>
            <Suspense fallback={<div className='h-full md:w-[30%] max-w-full overflow-hidden'>
                <img src="MercedesBenz.jpg" alt="" className='w-full h-full object-cover' />
            </div>}>
                <HeroImageSlider/>
            </Suspense>
        </div>
    </section>
  )
}

export default HeroSection