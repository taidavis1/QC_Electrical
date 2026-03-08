"use client";

import React from 'react'
import {IoPhonePortraitOutline, IoLocationOutline, IoMailOutline} from "react-icons/io5";
import { FaPhoneVolume } from "react-icons/fa6";

import Link from 'next/link';
import servicesData  from '@/components/ServicesData';
import { usePathname } from 'next/navigation';

export default function Footer() {

    const pathNames = usePathname();

    return (
        pathNames !== "/reviews" &&
            <div className='relative bg-footer pb-12 lg:pb-24'>
                <svg 
                    className='absolute text-white -mt-2 sm:-mt-4 top-0 w-full h-20 sm:h-44' 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"

                >
					<path 
						fill="currentColor" 
						fillOpacity="1" 
						d="M0,32L80,48C160,64,320,96,480,128C640,160,800,192,960,181.3C1120,171,1280,117,1360,90.7L1440,64L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
					>
					</path>
				</svg>
                <div className='lg:pt-40 pt-28 lg:px-0 px-2 mx-auto max-w-7xl'>
                    <div className=' flex flex-col items-center justify-center space-y-8 lg:space-y-8'>
                        <Link target='__blank' rel='noreferrer' href="tel:4088745885" className=' hover:bg-main transition ease-in-out duration-500 hover:text-navbar text-white border px-8 py-3 border-main rounded-3xl uppercase font-semibold'>
                            Get a Free Estimate
                        </Link>
                        <div className="text-center">
                            <span className="font-headerFont font-bold text-xl lg:text-4xl leading-tight text-white">
                                QC Electrical – San Jose Residential, Commercial & Industrial Electrical
                            </span>
                        </div>
                        <p className="text-white text-sm lg:text-lg max-w-3xl text-center mx-auto">
                            QC Electrical is a San Jose-based electrical contractor providing licensed residential, commercial, and industrial electrical services throughout San Jose and surrounding South Bay communities. We specialize in electrical troubleshooting, panel upgrades, EV charger installation, lighting systems, motors, and ongoing maintenance — delivering safe, code-compliant, and reliable electrical solutions.
                        </p>
                    </div>
                </div>
                <div className=' pt-8 lg:px-0 px-4 lg:pt-12 pb-12 mx-auto max-w-screen-xl'>
                    <div className=' grid lg:grid-cols-4 grid-cols-2 lg:items-center gap-8'>
                        <div className=' flex flex-col'>
                            <h2 className=' text-white font-bold text-lg font-headerFont lg:text-2xl mb-2 lg:mb-4'>
                                Quick Links
                            </h2>
                            <Link href={"/"} className=' hover:underline lg:text-base text-sm text-white mb-2 lg:mb-4'>
                                Home
                            </Link>
                            <Link href={"/#about"} className=' hover:underline lg:text-base text-sm text-white mb-2 lg:mb-4'>
                                About
                            </Link>
                            <Link href={"/#services"} className='hover:underline lg:text-base text-sm text-white mb-2 lg:mb-4'>
                                Services
                            </Link>
                            <Link href={"/#resources"} className='hover:underline lg:text-base text-sm text-white mb-2 lg:mb-4'>
                                Resources
                            </Link>
                        </div>
                        <div className=' flex flex-col'>
                            <h2 className=' font-bold text-white text-lg font-headerFont lg:text-2xl mb-2 lg:mb-4'>
                                Services
                            </h2>
                            {servicesData.slice(0,4).map((service, index) => (
                                <Link key={service?.name} href={"/#services"} className=' hover:underline lg:text-base text-sm text-white mb-2 lg:mb-4'>
                                    {service?.name}
                                </Link>
                            ))}
                        </div>
                        <div id='open-hours' className=''>
                            <h2 className=' font-bold font-headerFont text-white text-lg lg:text-2xl mb-2 lg:mb-4'>
                                Resources
                            </h2>
                            <div className='flex lg:text-base text-sm flex-col'>
                                <span className=' text-white mb-4'>Monday - Friday</span>
                                <span className=' text-white mb-4'>8:00AM - 5:00PM</span>
                                <Link target='_blank' rel='noreferrer' href={"/sitemaps.xml"} className=' text-white mb-4'>
                                    Sitemaps
                                </Link>
                                <Link href={"/#resources"} className=' text-white mb-4'>
                                    FAQ
                                </Link>
                            </div>
                        </div>
                        <div className=' flex flex-col'>
                            <h2 className=' font-headerFont font-bold text-white text-lg lg:text-2xl mb-2 lg:mb-4'>
                                Contact
                            </h2>
                            <ul className=' text-white space-y-2 lg:space-y-4 text-sm lg:text-base list-inside'>
                                <li>
                                    <Link href="tel:4088745885" className=' transition inline-flex space-x-1 items-center hover:underline'>
                                        <IoPhonePortraitOutline className='w-5 hidden lg:block h-5' />
                                        <span>(408) 874-5885</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="tel:4087752777" className=' transition inline-flex space-x-1 items-center hover:underline'>
                                        <IoPhonePortraitOutline className='w-5 hidden lg:block h-5' />
                                        <span>(408) 775-2777</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="mailto:quote@qcelectrical.net" className='lg:w-max transition inline-flex items-center space-x-1 hover:underline'>
                                        <IoMailOutline className='w-5 hidden lg:block h-5' />
                                        <span className=''>
                                            quote@qcelectrical.net
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <hr className='border border-gray-200 lg:mx-24'></hr>
                <div className='lg:pt-12 pt-6 mx-auto max-w-screen-xl'>
                    <div className=' lg:flex-row flex-col flex lg:justify-between lg:gap-y-0  gap-y-4'>
                        <div className='inline-flex justify-center lg:justify-start lg:order-1 order-2 text-base lg:text-lg text-white space-x-1'>
                            <span>
                                © {new Date().getFullYear()}
                            </span>
                            <Link className='hover:underline font-bold text-white' href='/'>QC Electrical </Link>
                            <span>All rights reserved.</span>
                        </div>
                        <div className='lg:text-xl lg:order-2 order-1 text-base lg:justify-start justify-center inline-flex lg:items-start text-white space-x-4'>
                            <span>
                                QC Electrical - San Jose, CA
                            </span>
                        </div>
                    </div>
                </div>
            </div>
    )
};