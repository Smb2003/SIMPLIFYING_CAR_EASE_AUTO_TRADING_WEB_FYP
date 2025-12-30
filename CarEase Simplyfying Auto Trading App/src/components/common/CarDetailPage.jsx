import { authData } from '@/context/AuthContext';
import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css';
import "../../App.css"
import { FaCalendarDays, FaLocationDot } from "react-icons/fa6";
import { FaGasPump, FaTachometerAlt } from 'react-icons/fa';
import { MdOutlineEngineering } from 'react-icons/md';
import { all } from 'axios';


const CarDetailPage = () => {
  const { _id } = useParams();
  const { allPost } = authData();
  const [filterCarDetails, setFilterCarDetails] = useState(null);

    useEffect(()=>{
        if(_id || allPost){
            const car = allPost.find(val=>val._id === _id);
            if(car && car._id !== filterCarDetails?._id){
                setFilterCarDetails(car||null);
            }
        }
    },[_id,allPost,filterCarDetails])
  useEffect(() => {
    console.log("Updated car details:", filterCarDetails);
  }, [filterCarDetails]); 

  return (
    <section className='p-10'>
      {filterCarDetails ? (
        <>
        <div className='w-full h-full flex'>
            <div className='flex px-10'>
                {
                    filterCarDetails.photos.length>1? 
                    <div className='flex gap-4 p-4'>
                        <div className='space-y-2' >
                            {
                                filterCarDetails.photos.map((image)=>(
                                    <img src={image} className='w-24 h-22'/>
                                ))
                            }
                        </div>
                        <div className='md:w-md overflow-hidden bg-amber-300'>
                                <Swiper
                                spaceBetween={0}
                                slidesPerView={1}
                                onSlideChange={() => console.log('slide change')}
                                onSwiper={(swiper) => console.log(swiper)}
                                pagination={{ clickable: true, }}
                                loop={true}
                                autoplay={{ delay: 12000, disableOnInteraction: false }}
                                modules={[Pagination, Autoplay]}
                                className="h-full w-full"
                                >
                                {
                                filterCarDetails.photos.map((image)=>(
                                    <SwiperSlide >
                                        <img src={image} alt="" className='md:w-[500px] h-full'/>
                                    </SwiperSlide>
                                ))}   
                            </Swiper>
                        </div>
                    </div>
                    :
                    <img src={filterCarDetails.photos[0]} alt="" className='md:w-[500px] h-full'/>
                }
            </div>
            <div className='flex-1 p-2 space-y-2'>
                <div className='flex justify-between items-center'>
                    <h2 className='md:text-4xl font-semibold text-red-900'>{filterCarDetails?.title}</h2>
                    <h3 className='md:text-2xl font-bold text-red-900 hover:scale-105'>PKR 24 Lacs</h3>
                </div>
                    <p className='md:inline-flex justify-center items-center gap-2 mb-3'><FaLocationDot/>Karachi, Pakistan</p>
                    <button className='md:block p-2 text-white bg-red-900 rounded text-xl hover:bg-white hover:text-red-900 border border-red-900 active:scale-95 my-3'>Chat with Seller</button>
                    <div className=''>
                        <h3 className='font-semibold text-xl'>Safety tips for transaction</h3>
                        <ol className='decoration-1 p-2 list-decimal'>
                            <li className='text-md'>Use a safe location to meet seller</li>
                            <li>Avoid cash transactions</li>
                            <li>Beware of unrealistic offers</li>
                        </ol>
                    </div>
            </div>
        </div>
        <div>

            <div className='md:px-30 py-3 w-full h-full'>
                <div className='w-full flex justify-around my-2'>
                    <div className='flex flex-col justify-center items-center hover:scale-95 text-red-800'>
                        <FaCalendarDays className='w-8 h-8 opacity-80' />
                        <p className="text-sm font-semibold">{filterCarDetails?.model}</p>
                    </div>
                    <div className='flex flex-col justify-center items-center hover:scale-95 '>
                        <FaGasPump className='w-8 h-8 opacity-80'/>
                        <p className="text-sm  font-semibold">{filterCarDetails?.engineType}</p>
                    </div>
                    <div className='flex flex-col justify-center items-center hover:scale-95'>
                        <MdOutlineEngineering className='w-8 h-8 opacity-80'/>
                        <p  className="text-sm  font-semibold">{filterCarDetails?.engineCC}</p>
                    </div>
                    <div className='flex flex-col justify-center items-center hover:scale-95'>
                        <FaTachometerAlt className='w-8 h-8 opacity-80'/>
                        <p  className="text-sm  font-semibold">Automatic</p>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-2 gap-2 w-1/2 py-10 mx-40'>
                <div className='bg-gray-100 rounded-sm flex justify-between p-2 '>
                    <p className='text-gray-700'>Registered In</p>
                    <p className='text-gray-400'>Karachi</p>
                </div>
                <div className='bg-gray-100 rounded-sm flex justify-between p-2'>
                    <p className='text-gray-700'>Color </p>
                    <p className='text-gray-400'>{filterCarDetails?.color}</p>
                </div>
                <div className='bg-gray-100 rounded-sm flex justify-between p-2'>
                    <p className='text-gray-700'>Assembly </p>
                    <p className='text-gray-400'>Local</p>
                </div>

                <div className='bg-gray-100 rounded-sm flex justify-between p-2'>
                    <p className='text-gray-700'>Engine Capacity</p>
                    <p className='text-gray-400'>{filterCarDetails?.engineCC} CC</p>
                </div>
                <div className='bg-gray-100 rounded-sm flex justify-between p-2'>
                    <p className='text-gray-700'>Body Type</p>
                    <p className='text-red-500'>Sedan</p>
                </div>
                <div className='bg-gray-100 rounded-sm flex justify-between p-2'>
                    <p className='text-gray-700'>Last Updated:</p>
                    <p className='text-gray-400'>{filterCarDetails?.updatedAt.substring(0,10)}</p>
                </div>
                <div className='bg-gray-100 rounded-sm flex justify-between p-2'>
                    <p className='text-gray-700'>Ad Ref #</p>
                    <p className='text-gray-400'>{filterCarDetails?._id}</p>
                </div>
            </div>
        </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </section>
  );
};

export default CarDetailPage;
