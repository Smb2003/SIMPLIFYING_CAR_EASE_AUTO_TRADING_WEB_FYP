import { Search } from 'lucide-react'
import React, { Suspense } from 'react'
import SearchBar from './SearchBar'
import FilterModes from './FilterModes'
// import CarListing from './CarListing'
const CarListing = React.lazy(()=>import('./CarListing'))

const CarDashboard = () => {
  return (
    <div>
        <div className='p-4'> 
          <h1 className='text-3xl font-semibold text-red-800 p-1'>Car Listing In Pakistan</h1>
        </div>
        <div className='flex gap-1 p-4'>
            <FilterModes/>
            <Suspense fallback={<div className='flex flex-1 justify-center items-center w-full text-xl'>Loading...</div>}>
              <CarListing/>
            </Suspense>
        </div>
    </div>
  )
}

export default CarDashboard