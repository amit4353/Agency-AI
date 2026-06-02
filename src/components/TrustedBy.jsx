import React from 'react'
import assets, { company_logos } from '../assets/assets'

const TrustedBy = () => {
  return (
    <div className='flex flex-col items-center px-4 sm:px-12 ls:px-24 lg:px-40 gap-10 text-gray-600 dark:white/80'>
        <h3 className='text-gray-400 font-semibold'>Trusted by leading company</h3>
        <div className="flex justify-center items-center flex-wrap gap-10 m-4">
            {company_logos.map((el,idx) => (<img key={idx} src={el} alt="" className='max-h-5 sm:max-h-6 dark:drop-shadow-xl hover:scale-105 duration-300 transition-transform ease-in-out cursor-pointer'/>))}
        </div>
    </div>
  )
}

export default TrustedBy;