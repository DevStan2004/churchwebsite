import React from 'react'

const GlobalContainer = ({children}) => {
  return (
    <div className='md:p-10 p-3 mt-20'>
        {children}
    </div>
  )
}

export default GlobalContainer