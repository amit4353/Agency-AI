import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'

const Services = () => {
    const servicesData = [
        {
            title : "Advertising",
            desription: 'We turn bold ideas into powerfull digital solutions that connect, engage...',
            icon : assets.ads_icon
        },
        {
            title : "Content Marketing",
            desription: 'We help you execute your plan and deliver result.',
            icon : assets.marketing_icon
        },
        {
            title : "Content Writing",
            desription: 'We help you create a marketing strategy that drives results.',
            icon : assets.content_icon
        },
        {
            title : "Social Media",
            desription: 'We help you build a strong social media presence and engage with your audience.',
            icon : assets.social_icon
        },
        
    ]
  return (
    <div id='services' className='relative flex flex-col items-center px-4 gap-7 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden'/>

        <Title title='How can we help?' desc='From strategy to execution, we craft digital solution that move you business forward.'/>

        <div className="flex flex-col md:grid grid-cols-2">
            {servicesData.map((service, idx)=>(
                <ServiceCard key={idx} service={service} index={idx}/>
            ))}
        </div>

    </div>
  )
} 

export default Services 