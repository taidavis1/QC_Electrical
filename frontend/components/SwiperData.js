"use client";

import React from 'react';
import Image from 'next/image';

import { Swiper, SwiperSlide} from 'swiper/react';
import { Autoplay, FreeMode, Navigation} from 'swiper/modules';
import { MdKeyboardArrowRight , MdKeyboardArrowLeft} from "react-icons/md";

import { Gallery, Item } from 'react-photoswipe-gallery';

import 'swiper/css';
import 'swiper/css/bundle';
import 'swiper/css/navigation';
import 'photoswipe/dist/photoswipe.css';


export const SwiperData = ({name , SectionData}) => {

    const swiperRef = React.useRef(null);

    const options = {	
        zoom: false,
        tapAction: 'close',
        doubleTapAction: false,
        wheelToZoom: true
	};

    const PrevArrow = () => (
        <div onClick={() => swiperRef.current?.slidePrev()} className={`custom-swiper-button-prev transition duration-300 ease-in-out ${!name && "lg:opacity-0 lg:group-hover:opacity-100 translate-y-4"} absolute top-1/2 -left-4 lg:left-0 z-10 rounded-full p-4 cursor-pointer`}>
            <MdKeyboardArrowLeft className={`lg:w-12 lg:h-12 w-8 h-8 text-accent`} />
        </div>
    );

    const NextArrow = () => (
        <div onClick={() => swiperRef.current?.slideNext()} className={`custom-swiper-button-next ${!name && "lg:opacity-0 lg:group-hover:opacity-100 translate-y-4"} transition duration-300 ease-in-out absolute top-1/2 -right-4 lg:right-0 z-10 rounded-full p-4 cursor-pointer`}>
            <MdKeyboardArrowRight className={`lg:w-12 lg:h-12 w-8 h-8 text-accent`} />
        </div>
    );

    return (

        <Gallery options={options}>
            <Swiper
                loop={true}
                spaceBetween={20}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                    },
                    720: {
                        slidesPerView: 1,
                    }
                }}
                speed={7000}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                }}
                className={`lg:h-[600px] relative`}
                modules={[Autoplay]}
            >
                {SectionData.map((item, index) => (
                    <SwiperSlide key={index} className={`group  cursor-pointer aspect-square rounded-2xl relative`}>
                        <Item width="600" height="600" original={item} alt={`QC Electrical Images`}>
                            {({ ref, open }) => (
                                <div className=' sticky h-full'>
                                    <Image 
                                        fill 
                                        onClick={open} 
                                        ref={ref} 
                                        src={item} 
                                        alt={`QC Electrical Images`} 
                                        className= {`rounded-2xl w-full h-full`} 
                                    />
                                    <div 
                                        onClick={open} 
                                        ref={ref} 
                                        className='img-test2 absolute top-0 w-full h-full'
                                    />
                                </div>
                            )}
                        </Item>
                    </SwiperSlide>
                ))}
            </Swiper>
        </Gallery>
    );
};

export default SwiperData;