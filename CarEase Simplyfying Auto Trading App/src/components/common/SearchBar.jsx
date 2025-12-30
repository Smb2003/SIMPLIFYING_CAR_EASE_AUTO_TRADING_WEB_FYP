import React, { useCallback, useState } from 'react'
import { FaSearch } from "react-icons/fa";
const SearchBar = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Search Term:', searchTerm);
        setSearchTerm('');
    }
  return (
    <section className=' w-full mt-4 mb-4 '>   
        <div className='w-full'>
            <h3 className='font-semibold mb-2 '>Search By Brand</h3>
            <form 
            onSubmit={handleSubmit}
            className='relative w-full flex items-center justify-center'
            >
                <input 
                type="text" 
                name="CarSearch" 
                id="CarSearch"
                value={searchTerm}
                placeholder='e.g. Toyota'
                className='w-full p-2 border border-gray-300 font-semibold rounded-l-sm focus:outline-none focus:ring-2 focus:ring-red-700'
                onChange={(e)=>setSearchTerm(e.target.value)}
                />
                <button 
                type="submit" 
                className=' bg-red-900 h-full text-white hover:text-black hover:bg-white p-3 rounded-r-sm border border-red-700'
                >
                    <FaSearch className='w-4 h-4'/>
                </button>
            </form>
        </div>
    </section>
  )
}

export default SearchBar