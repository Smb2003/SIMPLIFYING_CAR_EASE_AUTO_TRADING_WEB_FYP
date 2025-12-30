import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css';
import "../../App.css"
const HeroImageSlider = () => {
  return (
    <>
        <div className='h-full md:w-[65%] max-w-full overflow-hidden'>
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                pagination={{ clickable: true, }}
                loop={true}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
                modules={[Pagination, Autoplay]}
                className="h-full w-full"
                >
                <SwiperSlide >
                    <img src="MercedesBenz.jpg" alt="" className='w-full h-full object-cover '/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="150.jpg" alt="" className='w-full h-full object-cover '/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="adam-stefanca-hdMSxGizchk-unsplash.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="Car.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="Car2.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="FoxyCar.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="Hustle.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="Bugatti.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src="BMW.jpg" alt="" className='w-full h-full object-cover'/>
                </SwiperSlide>
            </Swiper>
        </div>
    </>
  )
}

export default HeroImageSlider