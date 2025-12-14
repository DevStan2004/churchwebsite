import React from 'react'
import GlobalContainer from './GlobalContainer'
import picture1 from '@/images/picture1.jpeg'
import picture2 from '@/images/picture2.jpeg'
import picture3 from '@/images/picture3.jpeg'
import GridContainer from './GridContainer'
import H2 from './Heading'

const Happening = () => {
  return (
    <GlobalContainer>
        <div className="flex md:flex-row flex-col justify-between items-start mb-10">
            <H2>
                <span >WHAT'S <br /> HAPPENING</span>
            </H2>
            <button className="rounded-full py-3 px-10 text-white bg-green-500">VIEW ALL EVENTS</button>
        </div>
        <GridContainer gridCol={'md:grid-cols-3'}>
            <div className="flex flex-col gap-3 items-center">
                <div className="rounded-2xl w-full flex md:p-5 p-3 items-center h-60" style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5)),url(${picture1.src})`
                }}>
                    <span className='text-6xl text-white font-extrabold'>DOLLAR <br /> DRIVE</span>
                </div>
                <span className='text-3xl text-black font-extrabold'>DOLLAR DRIVE</span>
                <span className='text-2xl text-black font-extrabold'>DEC. 14</span>
            </div>
            <div className="flex flex-col gap-3 items-center">
                <div className="rounded-2xl w-full flex md:p-5 p-3 items-center h-60" style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5)),url(${picture2.src})`
                }}>
                    <span className='text-6xl text-white font-extrabold'>CHRISTMAS <br /> MEALS</span>
                </div>
                <span className='text-3xl text-black font-extrabold'>CHRISTMAS MEALS</span>
                <span className='text-2xl text-black font-extrabold'>DEC. 20-21</span>
            </div>
            <div className="flex flex-col gap-3 items-center">
                <div className="rounded-2xl w-full flex md:p-5 p-3 items-center h-60" style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5)),url(${picture3.src})`
                }}>
                    <div className="flex flex-col items-end">
                        <span className='text-3xl text-white font-extrabold'>CHRISTMAS SERVING</span>
                        <p className="text-white">JOIN A TEAM!</p>
                    </div>
                </div>
                <span className='text-3xl text-black font-extrabold'>DOLLAR DRIVE</span>
                <span className='text-2xl text-black font-extrabold'>DEC. 23 & 24</span>
            </div>
        </GridContainer>
    </GlobalContainer>
  )
}

export default Happening