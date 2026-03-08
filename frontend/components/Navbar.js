"use client";

import React, {useState} from 'react';
import Logo from "@/public/Logo.png";
import Image from 'next/image';
import { setActiveTab } from '@/redux/ActiveTabSlice';
import { useSelector, useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { HiBars3BottomLeft, HiMiniXMark } from "react-icons/hi2";
import { FiPhone, FiCalendar } from "react-icons/fi";
import { CiLocationOn } from "react-icons/ci";


export const Navbar = () => {

    const [Scroll, SetScroll] = React.useState(false);

	const [isOpen, setIsOpen] = useState(false);

    const activeTab = useSelector((state) => state.activeTab.value);

    const dispatch = useDispatch();

	const isActive = React.useCallback(
        (tabName) => activeTab === tabName ? 'lg:border-t text-main lg:border-t-main' : "t-underline hover:opacity-60",
        [activeTab]
    );

    const pathNames = usePathname();

    React.useEffect(() => {
        dispatch(setActiveTab(pathNames));
    }, [pathNames, dispatch]);

    React.useEffect(() => {
        const Change_color = () => {
            if (window.scrollY >= 10) {
                SetScroll(true);
            }
            else { SetScroll(false); }
        };
        window.addEventListener("scroll", Change_color);
    }, []);

    const navData = [
        {
            name: "Home",
            link: "/",
        },
        {
            name: "About",
            link: "/#about",
        },
        {
            name: "Services",
            link: "/#services",
        },
        {
            name: "Resources",
            link: "/resources/",
        },
    ];

    const topNav = [
        {name: "(408) 874-5885 | (408) 775-2777" , link: "", icon: <FiPhone className=' w-7 h-7' />},
        {name: "Open Hours: Mon-Sun 8am-5pm" , link: "", icon: <FiCalendar className=' w-7 h-7' />},
    ];

    return (
        <div className="fixed top-0 inset-x-0 z-150">

            <div className={`hidden ${Scroll? "bg-main text-white" : "bg-transparent text-black py-4"} transition-all duration-500 ease-in-out w-full justify-between items-center px-12 py-2 lg:flex`}>
                <div className=' flex space-x-20 items-center'>
                    {topNav.map((item, index) => (
                        <div key={index} className='flex cursor-pointer font-content space-x-6 items-center'>
                            {item?.icon}
                            <Link href={item?.link} className='text-base tracking-wider font-bold'>{item?.name}</Link>
                        </div>
                    ))}
                </div>
                <div className=' flex items-center space-x-3'>
                    <CiLocationOn className=' w-8 h-8' />
                    <Link href="https://maps.app.goo.gl/5T8gkAPGspHrH2YG6" className='text-base tracking-wider font-bold'>
                        San Jose | Bay Area Electrician
                    </Link>
                </div>
            </div>

			<div className={` ${Scroll ? "bg-white" : " bg-transparent"} px-2 lg:px-0 transition-all duration-500 ease-in-out`}>
                <div className=' lg:px-0 px-1 lg:mx-24'>
                    <div className=' flex justify-between items-center'>
                        <div className=' flex cursor-pointer'>
                            <Image className={`${Scroll? "lg:w-24 w-20": "w-32"} transition-all duration-500 ease-in-out`} src={Logo} alt='TBT Machining Logo' />
                        </div>
                        <div onClick={() => setIsOpen(!isOpen)} className={`${isOpen? 'pointer-events-none' : ''} lg:hidden cursor-pointer`}>
							<HiBars3BottomLeft className={`text-3xl ${isOpen? 'opacity-0' : 'opacity-100'} ${Scroll? "text-main" : "text-main"} transition-all duration-500`} />
                        </div>
                        <div className={`hidden lg:flex font-nav ${Scroll? "text-nav-txt" : "text-nav-txt"} space-x-24 items-center`}>
                            {navData.map((data, index) => (
                                <Link key={index} href={data.link} className={`${isActive(data?.link)} py-2 cursor-pointer text-lg`}>
                                    {data.name}
                                </Link>
                            ))}
                        </div>
                        <Link href={"tel:4088745885"} className={`px-4 lg:block hidden font-nav transition-all duration-500 ease-in-out ${Scroll? " border border-main text-main hover:bg-main hover:text-white" : "bg-main text-white hover:opacity-50"} rounded-xl text-center py-4`}>
                            Get a Free Estimate 
                        </Link>
                    </div>
                </div>
            </div>
            <div className={`fixed top-0 right-0 w-2/3 h-full text-white lg:hidden ${isOpen? "translate-x-0": " translate-x-full"} transition-all duration-1000 ease-in-out bg-main`}>
                <div className=' relative'>
                    <HiMiniXMark onClick={() => setIsOpen(!open)} className={` ${isOpen? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} text-white text-3xl transition-all duration-500 ease-in-out absolute top-4 right-2 cursor-pointer`} />
                </div>
                <div className="flex flex-col mt-14 space-y-4 h-full">
                    <div className='flex flex-col space-y-4'>
                        {navData.map((data, index) => (
                            <Link 
                                key={index}
                                href={data?.link}
                                onClick={() => setIsOpen(false)}
                                className="text-lg py-4 hover:opacity-50 transition border-b px-6 duration-500 ease-in-out"
                            >
                                {data?.name}
                            </Link>
                        ))}
                    </div>
                    <div className=' flex mt-12 justify-center items-center'>
                        <Link href={"tel:4088745885"} className={`w-41.25 transition-all duration-500 text-main ease-in-out border border-main rounded-xl text-center py-3`}>
                            Get a Free Estimate
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
};