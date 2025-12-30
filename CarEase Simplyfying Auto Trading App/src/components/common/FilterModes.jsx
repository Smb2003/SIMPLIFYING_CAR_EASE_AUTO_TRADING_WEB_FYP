import React, { useState } from 'react'
import SearchBar from './SearchBar';

const FilterModes = () => {
    const [filter,setFilter] = useState({});
    const [otherCity,setOtherCity] = useState("");
    const carBrands = [
        "Toyota", "Honda", "Suzuki", "Nissan", "Ford",
        "Daihatsu", "Hyundai", "Kia", "Changan", "Mazda"
    ];
    const city = [
        "Karachi","Lahore","Peshawer","Rawalpindi",
        "Quetta","Hyderabad"
    ]
    const handleSubmitFilterForm = (e) => {
        e.preventDefault();
        console.log(filter);
    }
  return (
    <section 
    className='w-1/4 border rounded-lg shadow-md h-full'>
        <div className='bg-red-800 text-white rounded-t-lg flex justify-between'>
            <h2 className='md:text-md py-2 px-3 text-lg font-semibold mb-1'>SHOW RESULTS BY:</h2>
        </div>
        <div className='px-2 py-1'>
            <SearchBar />
        </div>
        <form onSubmit={handleSubmitFilterForm}>

                <div className='flex flex-col gap-4 p-4'>
                    <div>
                        <h3 className='font-semibold mb-2'>City</h3>
                        <div>
                            {
                                city?.map((city,index)=>(
                                    <label key={index} className='block'>
                                        <input 
                                        type="checkbox" 
                                        className='mr-2'
                                        onChange={e => setFilter(prev => ({
                                            ...prev,
                                            cities: e.target.checked
                                            && [...(prev?.cities || []), city]
                                        }))}
                                        />
                                        {city}
                                    </label>)
                                )
                            }
                            <div className='space-y-2 my-2'>
                                <label className='font-semibold' htmlFor='Othercity'>Other</label>
                                <input type="text" name="city" id="Othercity" placeholder='e.g. Faisalabad etc.' className=' w-full px-2 py-2 font-semibold rounded-sm border border-gray-300' onChange={(e)=>setTimeout(()=>setFilter(prev=>({...prev,cities:[e.target.value]})),1500)}/>
                            </div>

                        </div>
                    </div>
                    <div>
                        <h3 className='font-semibold mb-2'>Make</h3>
                        <div className='mb-2'>
                            {
                                carBrands?.map((brand, index) => (
                                    <label key={index} className='block'>
                                        <input 
                                        type="checkbox" 
                                        className='mr-2'
                                        onChange={e => setFilter(prev => ({
                                            ...prev,
                                            brands: e.target.checked
                                            ? [...(prev?.brands || []), brand]
                                            : prev?.brands?.filter(b => b !== brand)
                                        }))}
                                        />
                                        {brand}
                                    </label>)
                            )}
                        </div>
                        <div className='mb-2'>
                            <h3 className='font-semibold mb-2'>Model</h3>
                            <input type="number" name="model" placeholder='e.g. 2020' className='w-full border p-2 rounded' onChange={e => setTimeout(()=>setFilter(prev => ({...prev, [e.target.name]: e.target.value})),1500)}/>
                        </div>
                        <div>
                            <h3 className='font-semibold mb-2'>Color</h3>
                            <input type="color" className='w-full h-10 p-0 border-0'/>

                        </div>
                
                    </div>
                    <div>
                        <h3 className='font-semibold mb-2'>Price Range</h3>
                        <div className='flex gap-2'>
                            <div>
                                <input 
                                type="text" 
                                name="minPrice" 
                                className='w-full border border-gray-300 rounded p-2' 
                                placeholder='From'
                                onChange={(e)=> setFilter(prev => ({...prev, [e.target.name]: e.target.value}))}
                                />
                                <span className='text-xs mx-2'>Min Price</span>
                            </div>
                            <div>
                                <input 
                                type="text" 
                                name="maxPrice" 
                                className='w-full border border-gray-300 rounded p-2'  
                                placeholder='To'
                                onChange={(e)=> setFilter(prev => ({...prev, [e.target.name]: e.target.value}))}
                                />
                            <span className='text-xs mx-2'>Max Price</span> 
                            </div>
                        </div>
                    
                    </div>
                    <div>
                        <h3 className='font-semibold mb-2'>Year</h3>
                        <div className='flex gap-2'>
                            <div>
                                <input 
                                type="text" 
                                name="fromYear" 
                                className='w-full border border-gray-300 rounded p-2' 
                                placeholder='From'
                                onChange={(e)=> setTimeout(()=>setFilter(prev => ({...prev, [e.target.name]: e.target.value})),1500)}
                                />
                                <span className='text-xs mx-2'>Min Price</span>
                            </div>
                            <div>
                                <input 
                                type="text" 
                                name="toYear" 
                                className='w-full border border-gray-300 rounded p-2'  
                                placeholder='To'
                                onChange={(e)=> setTimeout(()=>setFilter(prev => ({...prev, [e.target.name]: e.target.value})),1500)}
                                />
                            <span className='text-xs mx-2'>Max Price</span> 
                            </div>
                        </div>
                    
                </div>
                <button type="submit"></button>
            </div>

        </form>

    </section>
  )
}

export default FilterModes