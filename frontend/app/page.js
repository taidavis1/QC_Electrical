"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import sectionIcon from "@/public/Icon/sectionIcon.svg";

import Section1Pic_1 from "@/public/section1Pic/1.png";
import Section1Pic_2 from "@/public/section1Pic/2.png";
import Section1Pic_3 from "@/public/section1Pic/3.png";
import Section1Pic_4 from "@/public/section1Pic/4.png";

import { motion, AnimatePresence } from 'motion/react';

import ProfileResources from "@/public/Carousel/profileResource.svg"

import { IoMdCheckmarkCircleOutline } from "react-icons/io";


import { Carousel } from '@/components/HomeCarousel';
import servicesData from '@/components/ServicesData';
import SwiperData from '@/components/SwiperData';
import { faqData } from '@/components/faqData';

export default function page() {

	const Section1Data = [
		{altName: "QC Electrical Install EV Charger in San Jose" , img: Section1Pic_1},
		{altName: "QC Electrical Install Electric Panel Commercial" , img: Section1Pic_2},
		{altName: "QC Electrical Install ELectric for Machine Shop" , img: Section1Pic_3},
		{altName: "QC Electrical Install ELectric for Machine Shop" , img: Section1Pic_4},

	];

	const SectionWhyData = [
		{name: "Licensed & Code-Compliant", desc: "All work is completed to California electrical code standards for safe and reliable performance."},
		{name: "25+ Years of Hands-On Industry Experience", desc: "Decades of real-world electrical troubleshooting, panel work, and system installations in San Jose."},
		{name: "Clean, Organized & Professional Workmanship", desc: "Neat wiring, labeled panels, and structured installations for long-term reliability."},
		{name: "Honest Communication & Transparent Recommendations", desc: "Clear explanations and straightforward service without unnecessary upselling."},
	];

	const imgData = Array.from({
		length: 10,
	}, (_, index) => {
        return `/section3Pic/${index + 1}.png`
	});

	const [openIndex, setOpenIndex] = React.useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };


	return (
		<div>

			<Carousel />

			<motion.section
				initial={{ opacity: 0, x: -100 }}
				whileInView={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.8, type: "spring", stiffness: 100}}
				viewport={{amount: 0.3}}
				id="about" 
				className=' bg-[#F8FAFC]'
			>
				<div className='pb-12 lg:pb-24 px-2 pt-14 lg:pt-34 lg:px-0 mx-auto max-w-7xl'>
					<div className=' flex lg:flex-row flex-col gap-8 lg:gap-12 items-center'>
						<div className='lg:w-4/5 space-y-6'>
							<div className=' font-header space-x-2 tracking-wide text-3xl lg:text-4xl flex items-center flex-wrap'>
								<h1 className=' text-main'>
									San Jose’s Trusted 
								</h1>
								<h1 className=''>
									Electrical Contractor
								</h1>
								<Image className='lg:w-16 lg:h-16 w-12 h-12 lg:-translate-y-4' src={sectionIcon} alt='QC Electrical Section Icon' />
							</div>
							<div className=' flex items-center'>
								<div className='text-base space-y-4'>
									<p className=''>
										QC Electrical is a San Jose-based electrical contractor serving homeowners, businesses, and industrial facilities throughout San Jose and surrounding South Bay communities. With over 25 years of hands-on experience, we provide dependable electrical troubleshooting, panel and control work, lighting installation, motor connections, and ongoing maintenance services. Every project is completed with a focus on safety, precision, and long-term reliability.									</p>
									<p className=''>
										We take pride in delivering clean, organized workmanship and clear communication from start to finish. Whether supporting residential repairs, commercial upgrades, or project-based electrical work, QC Electrical is committed to providing professional, code-compliant solutions that power San Jose safely and efficiently.
									</p>
								</div>
							</div>
						</div>
						<div className=' w-full grid grid-cols-2 place-items-center gap-4'>
							{Section1Data.map((item, index) => (
								<div className={` w-full cursor-pointer group overflow-hidden rounded-2xl shadow-xl`} key={index}>
									<Image src={item.img} alt={item.altName} className={`w-full h-full group-hover:scale-110 group-hover:opacity-50 transition duration-500 rounded-2xl`} />
								</div>
							))}
						</div>
					</div>
				</div>
			</motion.section>

			<motion.section 
				initial={{ opacity: 0, x: 100 }}
				whileInView={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.8, type: "tween", stiffness: 100}}
				id="services" 
				className='bg-white'
			>
				<div className='pb-8 lg:pb-12 px-2 pt-12 lg:pt-24 lg:px-0 mx-auto max-w-7xl'>
					<div className=' space-y-4 flex flex-col items-center justify-center'>
						<div className=' font-header lg:-translate-x-4 space-x-2 tracking-wide text-3xl lg:text-4xl flex items-center flex-wrap'>
							<Image className='lg:w-16 lg:h-16 w-12 h-12 hidden lg:block lg:-translate-y-8' src={sectionIcon} alt='QC Electrical Section Icon' />
							<h1 className=' text-main'>
								Professional Electrical
							</h1>
							<h1 className=''>
								Services in San Jose
							</h1>
						</div>
						<div className=' lg:text-center lg:w-3/4'>
							<p className=' text-lg text-content'>
								QC Electrical provides licensed residential, commercial, and industrial electrical services in San Jose and surrounding South Bay cities. From troubleshooting and panel work to lighting installation and maintenance, we deliver safe, reliable, and code-compliant solutions.
							</p>
						</div>
					</div>
					<div className=' mt-8 lg:mt-16'>
						<div className='lg:grid-cols-4 grid gap-8'>
							{servicesData.map((item, index) => (
								<div className=' cursor-pointer p-3 lg:p-4 border border-transparent transition duration-300 hover:border-main rounded-2xl shadow-xl' key={index}>
									<Image src={item?.icon} alt={item?.name} className=' w-20 h-20 lg:w-28 lg:h-28' />
									<div className='flex items-center mt-4'>
										<div className={`${index === 6? "": "lg:w-4/5"}`}>
											<h2 className=' text-lg lg:text-xl font-header'>
												{item?.name}
											</h2>
										</div>
									</div>
									<p className='mt-4 text-sm lg:text-base'>
										{item?.desc}
									</p>
								</div>
							))}
						</div>
					</div>
					<div className=' lg:mt-20 mt-12 flex justify-center'>
						<Link href={"tel:4088745885"} className=' rounded-full duration-500 transition-all ease-in-out hover:opacity-60 hover:shadow-lg hover:-translate-y-2 text-center w-[200px] text-white py-4 bg-main font-nav'>
							Get A Free Estimate
						</Link>
					</div>
				</div>
			</motion.section>

			<section className='bg-[#F3FBF7] relative'>
				<svg  
					className="absolute text-white -top-8 lg:-top-12 w-full h-20 sm:h-44 "
					preserveAspectRatio="none"
					xmlns="http://www.w3.org/2000/svg" 
					viewBox="0 0 1440 320"
				>
					<path 
						fill="currentColor" 
						d="M0,128L60,154.7C120,181,240,235,360,234.7C480,235,600,181,720,154.7C840,128,960,128,1080,149.3C1200,171,1320,213,1380,234.7L1440,256L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
					>
					</path>
				</svg>
				<div className='pb-12 lg:pb-24 px-2 pt-14 lg:pt-44 lg:px-0 mx-auto max-w-7xl'>
					<div className=' lg:grid-cols-2 grid items-center gap-12'>
						<div className=" lg:px-4 mx-auto w-full max-w-[370px] mt-8 rounded-2xl sm:max-w-md md:max-w-2xl">
							<SwiperData SectionData={imgData}  />
						</div>
						<div className=''>
							<div className=' font-header space-x-2 tracking-wide text-3xl lg:text-4xl flex items-center flex-wrap'>
								<h1 className=''>
									Why San Jose Trusts
								</h1>
								<h1 className='text-main'>
									QC Electrical?
								</h1>
							</div>
							<p className=' text-content mt-8 text-lg'>
								QC Electrical delivers professional, code-compliant electrical services across San Jose and surrounding South Bay cities. We focus on safety, precision, and dependable workmanship for residential, commercial, and industrial projects.
							</p>
							<div className=' mt-8 space-y-8'>
								{SectionWhyData.map((item, index) => (
									<div key={index} className=''>
										<div className=' flex space-x-2'>
											<IoMdCheckmarkCircleOutline className=' text-main w-8 h-8' />
											<div className=' space-y-2'>
												<h2 className=' text-lg lg:text-xl font-header'>
													{item?.name}
												</h2>
												<p className=' text-content'>
													{item?.desc}
												</p>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			<motion.section 
				id="resources" className='bg-white'
				initial={{ opacity: 0}}
				whileInView={{ opacity: 1 }}
				transition={{ duration: 0.8}}
			>
				<div className='pb-12 lg:pb-12 px-2 pt-14 lg:pt-28 lg:px-0 mx-auto max-w-7xl'>
					<div className=' space-y-8 lg:space-y-4 flex flex-col items-center justify-center'>
						<div className=' font-header lg:-translate-x-4 space-x-2 tracking-wide text-3xl lg:text-4xl flex items-center flex-wrap'>
							<Image className='lg:w-16 lg:h-16 w-12 h-12 lg:-translate-y-8' src={sectionIcon} alt='QC Electrical Section Icon' />
							<h1 className=''>
								Your Electrical
							</h1>
							<h1 className='text-main'>
								Questions, Answered
							</h1>
						</div>
						<div className=' text-center lg:w-3/4'>
							<p className=' text-lg text-content'>
								QC Electrical provides licensed residential, commercial, and industrial electrical services in San Jose and surrounding South Bay cities. From troubleshooting and panel work to lighting installation and maintenance, we deliver safe, reliable, and code-compliant solutions.
							</p>
						</div>
					</div>
					<div className='lg:mt-20 mt-8 grid lg:grid-cols-2 items-center gap-12'>
						<div className=' lg:space-y-2 space-y-4'>
							{faqData.map((item, index) => (
								<div key={index} className="h-fit overflow-hidden">
									<button
										onClick={() => toggleFAQ(index)}
										className="flex border-b border-b-main rounded-2xl justify-between items-center w-full group p-4 lg:p-6 text-left cursor-pointer transition-colors duration-500 group"
									>
										<span className="lg:text-lg text-main text-base font-headerFont pr-6 text-left flex-1">
											{item.question}
										</span>
										<div className="shrink-0 w-6 h-6 flex items-center justify-center">
											<motion.span
												animate={{ rotate: openIndex === index ? 45 : 0 }}
												transition={{ duration: 0.3 }}
												className="text-main text-base lg:text-xl font-bold"
											>
												{openIndex === index ? '−' : '+'}
											</motion.span>
										</div>
									</button>
									<AnimatePresence>
										{openIndex === index && (
											<motion.div
												initial={{ opacity: 0, height: 0 }}
												animate={{ opacity: 1, height: 'auto' }}
												exit={{ opacity: 0, height: 0 }}
												transition={{ duration: 0.3 }}
												className="overflow-hidden"
											>
												<div className="lg:px-6 px-4 pb-4 pt-4 lg:pt-8">
													<p className="text-txt  lg:text-base text-sm leading-relaxed text-left">
														{item.answer}
													</p>
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								</div>
							))}
						</div>
						<div className=' relative lg:h-full h-[400px]'>
							<Image src={ProfileResources} alt='QC Electrical Profile Image Resources' className=' object-cover w-full h-full rounded-xl' />
							<div className='absolute img-test2 top-0 w-full h-full rounded-xl'>
							</div>
						</div>
					</div>
				</div>
			</motion.section>
		</div>
	);
};
