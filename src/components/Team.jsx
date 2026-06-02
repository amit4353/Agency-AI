import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Team = () => {
    
  return (
   <div id='our-work' className='relative flex flex-col items-center px-4 gap-7 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
    <Title title="Meet the team" desc="A passionate team of digital experts dedicated to your brand's success. "/>

        <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 w-full  gap-y-8 gap-x-4">
            {teamData.map((team, idx) => (
                <div key={idx} className='flex items-center p-2 shadow-xl shadow-gray-100 rounded dark:shadow-gray-500 dark:shadow dark:border dark:border-gray-800 hover:scale-102 transition-transform duration-500 ease-in-out'>
                    <img src={team.image} alt="" className=' rounded-full w-14 h-14'/>
                    <div className="w-full px-5">
                        <h1 className='text-sm dark:text-white text-black font-extrabold'>{team.name}</h1>
                        <p className='text-xs text-gray-400'>{team.title}</p>
                    </div>
                </div>
            ))}
        </div>
   </div>
  )
}

export default Team