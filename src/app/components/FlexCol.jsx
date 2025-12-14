import React from 'react'

const FlexCol = ({children, className, items}) => {
  return (
    <div className={`flex flex-col gap-5 ${items || 'items-start'} ${className}`}>
        {children}
    </div>
  )
}

export default FlexCol