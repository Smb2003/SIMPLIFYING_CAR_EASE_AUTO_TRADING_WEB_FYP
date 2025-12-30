import { authData } from '@/context/AuthContext'
import { all } from 'axios';
import React from 'react'
import { FaTachometerAlt ,FaGasPump} from "react-icons/fa";
import { IoLogoModelS, IoIosImages } from "react-icons/io";
import { MdOutlineEngineering } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

const CarListing = () => {
    const navigate = useNavigate();
    const  {allPost} = authData();
  return (
    <section 
    className='grid grid-cols-1 border  rounded-sm border-gray-300 flex-1 gap-6 p-4'>
        {
            allPost || allPost.length > 0 ?
            <>  
                {
                    allPost.map((car,index)=>{
                        const {_id,photos,title,model,make,engineType, engineCC } = car;
                        return(
                            <div key={_id} className='w-full flex md:flex-row flex-col rounded-sm border border-gray-400 hover:shadow hover:shadow-black  relative' onClick={()=>{navigate(`/carDetails/${_id}`)}}>
                                <img src={photos[0]} alt="carPhoto" className=' md:w-52 h-full w-full rounded-sm object-fill '/>
                                <div className='absolute flex justify-center items-center gap-1 bottom-0 left-0 h-6 w-14 bg-black/55 text-center text-white'>
                                    <IoIosImages/>  
                                    <p >{photos.length}</p>
                                </div>
                                <div className='flex flex-col gap-9 p-6'>

                                    <h1 className='text-2xl font-bold '>{title}</h1>
                                    <h3 className='absolute right-2 top-2 font-semibold text-lg'>PKR 24 Lacs</h3>
                                    <div className='w-full flex justify-around gap-12'>
                                        <div className='flex flex-col justify-center items-center hover:scale-95'>
                                            <IoLogoModelS className='w-8 h-8 opacity-80' />
                                            <p  className="text-sm  font-semibold">{model}</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center hover:scale-95 '>
                                            <FaGasPump className='w-8 h-8 opacity-80'/>
                                            <p  className="text-sm  font-semibold">{engineType}</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center hover:scale-95'>
                                            <MdOutlineEngineering className='w-8 h-8 opacity-80'/>
                                            <p  className="text-sm  font-semibold">{engineCC}</p>
                                        </div>
                                        <div className='flex flex-col justify-center items-center hover:scale-95'>
                                            <FaTachometerAlt className='w-8 h-8 opacity-80'/>
                                            <p  className="text-sm  font-semibold">Automatic</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </>
            :
            <div className='flex justify-center items-center text-center'>
                <h1>No Post found!</h1>
            </div>
        }

    </section>
  )
}

export default CarListing