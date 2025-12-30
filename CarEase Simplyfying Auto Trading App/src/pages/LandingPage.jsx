import React from 'react'
import SlidingAnimationPage from './SlidingAnimationPage'
import HeroSection from '@/components/common/HeroSection'
import CarEaseFeatures from '@/components/common/Features'

const LandingPage = () => {
  return (
    <div className='inset-0'>
        <HeroSection/>
        <SlidingAnimationPage />
        <CarEaseFeatures/>
    </div>
  )
}

export default LandingPage