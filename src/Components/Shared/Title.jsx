import React from 'react'

const Title = ({title, subTitle}) => {
  return (
    <div className='text-center mt-15 mb-10 font-poppins'>
        <h1 className=' text-xl md:text-4xl font-bold font-serif'>{title}</h1>
        <p className='max-w-lg mx-auto mt-4 text-black/80 text-center'>{subTitle}</p>
    </div>
  )
}

export default Title
