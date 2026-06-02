import React from 'react'
import Title from './Title'
import OurWorkCard from './OurWorkCard'
import assets from '../assets/assets'

const OurWork = () => {
    const workData = [
        {
            title : "Dashboard management",
            description : "We help you execute your plan and deliver result.",
            image : assets.work_dashboard_management,
        },
        {
            title : "Mobile app marketing",
            description : "We turn bold ideas into powerful digital solution that connect..",
            image : assets.work_mobile_app,
        },
        {
            title : "Fitness app promotion",
            description : "We help you to create marketing strategy that drives results.",
            image : assets.work_fitness_app,
        },
    ]
  return (
    <div id='our-work' className='relative flex flex-col items-center px-4 gap-7 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
        <Title title={'Our latest work'} desc={'Browse our portfolio of innovation digital projects that showcase creativity performance, and results.'}/>

        <div className='flex max-sm:w-2/3 xl:justify-between lg:justify-between 2xl:justify-center md:justify-center sm:justify-center w-full flex-wrap max-sm:gap-10'>
            {
                workData.map((work,idx) => (
                    <div key={idx} className="max-sm:w-full lg:w-1/3 xl:1/3 md:w-1/3 flex flex-col  gap-2 rounded-xl  p-3">
                        <img src={work.image} alt="" className='h-58 w-full transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-gray-400 shadow-xl rounded-xl dark:hover:shadow-gray-700'/>
                        <h1 className='w-3/4 dark:text-white text-black font-bold ml-2'>{work.title}</h1>
                        <p className='w-3/4 text-xs text-gray-400 font-extrabold ml-2'>{work.description}</p>
                    </div>
                ))
            }    
        </div>
    </div>
  )
}

export default OurWork