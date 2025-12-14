import React from 'react'

const Heading = ({children}) => {
  return (
    <div className='md:text-6xl text-3xl font-extrabold text-black'>
        {children}
    </div>
  )
}

export default Heading