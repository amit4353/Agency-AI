import React from 'react'

const OurWorkCard = (props) => {
  return (
        <div className="max-sm:w-full lg:w-1/3 xl:1/3 md:w-1/3 flex flex-col  gap-2 rounded-xl p-3">
            <img src={props.img} alt="" className='h-58 w-full transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-gray-400 shadow-xl rounded-xl dark:hover:shadow-gray-700'/>
            <h1 className='w-3/4 dark:text-white text-black font-bold ml-2'>{props.title}</h1>
            <p className='w-3/4 text-xs text-gray-400 font-extrabold ml-2'>{props.desc}</p>
        </div>
  )
}

export default OurWorkCard