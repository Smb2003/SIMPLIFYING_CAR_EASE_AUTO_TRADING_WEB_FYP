import React from 'react'
import Slider from './Slider';
import { Outlet } from 'react-router-dom';
const Dashboard = () => {
  return (
    <div className='flex'>
        <Slider/>
        <Outlet/>
    </div>
  )
}

export default Dashboard