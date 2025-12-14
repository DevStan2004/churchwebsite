import React from 'react'

const GridContainer = ({children, gridCol, className}) => {
  return (
    <div className={`grid grid-cols-1 gap-5 ${gridCol || 'md:grid-cols-2'} ${className}`}>
        {children}
    </div>
  )
}

export default GridContainer