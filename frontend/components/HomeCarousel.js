"use client";

import React from 'react';

import { Swiper, SwiperSlide} from 'swiper/react';
import { Autoplay, EffectFade} from 'swiper/modules';

import Image from 'next/image';

import Carousel1 from "@/public/Carousel/1.png";
import Carousel2 from "@/public/Carousel/2.png";
import Carousel3 from "@/public/Carousel/3.png";

import TagIcon1 from "@/public/Icon/tagIcons/1.png";
import TagIcon2 from "@/public/Icon/tagIcons/2.png";
import TagIcon4 from "@/public/Icon/tagIcons/4.png";

import ProfilePic from "@/public/Carousel/profilePic.svg";

import { FiArrowDown } from 'react-icons/fi';


import {motion} from "motion/react";

import 'swiper/css';
import 'swiper/css/bundle';
import 'swiper/css/effect-fade';

import Link from 'next/link';
export const Carousel = () => {

    const carouselData = [
        {
            id: 1,
            title: "Fast Residential Electrical Services in San Jose",
            img: Carousel1,
            desc: "Panel upgrades, EV charger installation, lighting repair, and electrical troubleshooting with 30-minute response service across San Jose and the San Francisco Bay Area."
        },
        {
            id: 2,
            img: Carousel2,
            title: "Industrial & Commercial Electrical Support",
            desc: "Professional panel and control work, motors, starters, and project-based electrical services for commercial facilities throughout San Jose and the Bay Area."
        },
        {
            id: 3,
            img: Carousel3,
            title: "Electrical Troubleshooting & Repair",
            desc: "Reliable electrical maintenance, small jobs, and emergency service calls delivered safely and efficiently across San Jose and surrounding Bay Area cities."
        },
    ];

    const tagData = [
        {name: "25+ Years Local Experience", img: TagIcon1},
        {name: "Code-Compliant & Safety-Focused", img: TagIcon2},
        {name: "Residential & Commercial Specialists", img: TagIcon4},
    ]

    return (
        <section className={` img-test pt-38 lg:pb-0 pb-12 lg:pt-0 lg:h-[900px]`}>
            <div className=' mx-4 lg:mx-auto lg:max-w-7xl h-full'>
                <div className='grid lg:grid-cols-2 lg:gap-0 gap-12 items-center h-full relative'>
                    <div className='lg:h-full lg:mt-12 w-full max-w-[370px] mt-8 rounded-2xl sm:max-w-md md:max-w-2xl'>
                        <Swiper
                            loop={true}
                            initialSlide={0}
                            effect="fade"
                            autoplay={{
                                disableOnInteraction: false,
                                pauseOnMouseEnter: false,
                                delay: 2000
                            }}
                            fadeEffect={{crossFade: true}}
                            lazyPreloadPrevNext={1}
                            lazyPreloaderClass='swiper-lazy-preloader'
                            speed={5000}
                            modules={[Autoplay, EffectFade]}
                            
                            className="lg:h-full"
                        >
                            {carouselData.map((item) => (
                                <SwiperSlide className='lg:h-full' key={item.id}>
                                    {({ isActive }) => (
                                        <div className='flex flex-col lg:h-full justify-center'>
                                            <motion.div
                                                animate={{y: isActive ? 0 : -100, opacity: isActive ? 1 : 0}}
                                                transition={{duration: 1, ease: "easeInOut" , type: "spring", stiffness: 100}}
                                                className='space-y-8 lg:space-y-12'
                                            >
                                                <div className=''>
                                                    <span className='font-header lg:text-white text-3xl lg:text-5xl'>
                                                        {item.title}
                                                    </span>
                                                </div>
                                                <div className={``}>
                                                    <h1 className={`tracking-wider text-lg lg:text-xl capitalize text-content lg:text-white`}>
                                                        {item.desc}
                                                    </h1>
                                                </div>
                                            </motion.div>
                                            <div className=' flex items-center mt-16 lg:mt-14 space-x-4'>
                                                <Link className=' bg-main py-5 hover:opacity-50 transition ease-in-out duration-500 text-white shadow-lg rounded-full w-[210px] text-center lg:text-lg' href={"tel:4088745885"}>
                                                    Get A Free Estimate
                                                </Link>
                                                <Link className='items-center justify-center py-4 hover:opacity-50 transition ease-in-out duration-500 flex space-x-2 text-white w-[160px] text-center text-lg' href={"/#services"}>
                                                    <span>Learn More</span>
                                                    <FiArrowDown className='' />
                                                </Link>
                                            </div>
                                        </div>
                                    )}
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                    <div className='h-full'>
                        <Image src={ProfilePic} className='lg:w-[580px] lg:absolute lg:bottom-0 translate-y-12 lg:translate-y-2 lg:right-0' alt='QC electrical Owner Profile' />
                    </div>
                </div>
                <div className='lg:-mt-24 mt-8 sticky z-4 bg-white shadow-xl rounded-2xl'>
                    <div className=' grid lg:grid-cols-3 lg:mx-8 lg:place-items-center'>
                        {tagData.map((item, index) => (
                            <div key={index} className={`lg:p-2 p-1 flex items-center ${index !== 2 && "lg:border-r lg:border-r-main "} lg:h-[60%]`}>
                                <Image className='lg:w-1/4 w-1/5' src={item?.img} alt={item?.name} />
                                <h3 className=' lg:text-center lg:text-lg font-header text-main'>
                                    {item?.name}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
};