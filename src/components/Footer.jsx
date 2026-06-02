import React from 'react'
import assets from '../assets/assets'

const Footer = ({theme}) => {
  return (
    <div className='bg-gray-50 mt-20 flex flex-col justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 pt-10 dark:bg-gray-900/70 '>

        <div className="lg:w-full xl:w-full max-md:flex-col max-md:items-center max-md:gap-10 border-b flex justify-between pb-5 text-gray-300 ">

            <div className="lg:w-2/5 xl:2/5 max-md:w-3/4  border-b-gray-400 flex flex-col gap-5">
                <img src={theme === "dark" ? assets.logo_dark: assets.logo} alt="" className='w-42'/>
                <p className='text-sm text-gray-400'>From stratgy to execution, we craft digital solutions that move your business forward.</p>
                <div className="flex w-full gap-7 text-sm text-gray-400 pt-5">
                    <a href="#" className='hover:underline' >Home</a>
                    <a href="#services" className='hover:underline' >Service</a>
                    <a href="#our-work" className='hover:underline' >Our work</a>
                    <a href="#" className='hover:underline' >Testimonial</a>
                </div>
            </div>


            <div className=" lg:w-2/5 xl:2/5 max-md:w-3/4  flex flex-col gap-4">
                <h1 className='text-black dark:text-white text-md'>Subscribe to our newsletter</h1>
                <p className='text-gray-400 text-sm'>The latest news, articles, and resources, sent to your inbox weeekly </p>
                <form className="flex justify-between gap-5 pt-7 text-gray-600 max-sm:flex-col">
                    <input type="email" placeholder='Enter your email' className='px-5 text-sm bg-white rounded w-full outline-none max-sm:h-10'/> <button className='bg-primary text-white py-2 px-4 cursor-po rounded hover:scale-105 transition-transform duration-300 ease-in-out' type='submit'>Subscribe</button>
                </form>
            </div>
        </div>


        <div className="flex justify-between items-center w-full max-md:flex-col max-md:mt-10 ">
            <h1 className='text-sm text-gray-400'>Copyright 2026 @ agency ai - All Right Reserved.</h1>
            <div className="flex gap-5 py-10">
                <a href="">
                    <img src={assets.facebook_icon} alt="" className='hover:scale-150 transition-transform duration-300 ease-in-out w-5 max-md:w-4' />
                </a>

                <a href="">
                    <img src={assets.twitter_icon} alt="" className='hover:scale-150 transition-transform duration-300 ease-in-out w-5 max-md:w-4' />
                </a>

                <a href="">
                    <img src={assets.instagram_icon} alt="" className='hover:scale-150 transition-transform duration-300 ease-in-out w-5 max-md:w-4' />
                </a>

                <a href="">
                    <img src={assets.linkedin_icon} alt="" className='hover:scale-150 transition-transform duration-300 ease-in-out w-5 max-md:w-4' />
                </a>

            </div>
        </div> 
    </div>
  )
}

export default Footer