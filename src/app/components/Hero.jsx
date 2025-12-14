import React from 'react'
import banner from '@/images/banner.jpeg'

const Hero = () => {
  return (
    <div className='flex flex-col gap-5 items-start justify-center h-screen md:p-10 p-3 text-white' style={{
        backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.6)), url(${banner.src})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center'
    }}>
        <h1 className='md:text-5xl text-3xl font-bold'>LOVE JESUS. LOVE LIKE JESUS</h1>
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
                <p className='text-2xl font-bold'>FIRST CHURCH ONSITE</p>
                <div className="flex gap-2">
                    <span className='font-semibold text-lg'>SUNDAY</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>8:15AM</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>9:45am</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>11:15am</span>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <p className='text-2xl font-bold'>FIRST CHURCH LIVE ONLINE</p>
                <div className="flex gap-2">
                    <span className='font-semibold text-lg'>SUNDAY</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>8:15AM</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>9:45am</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>11:15am</span>
                </div>
            </div>
            <div className="flex flex-col gap-2 items-start shadow">
                <p className='text-2xl font-bold'>FIRST CHURCH REBROADCAST</p>
                <div className="flex gap-2">
                    <span className='font-semibold text-lg'>SUNDAY</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>4:30PM</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>9:45am</span>
                    <div className='w-[0.5px] h-[1.5rem] bg-white' />
                    <span className='font-semibold text-lg'>11:15am</span>
                </div>
            </div>
        </div>
        <button className='bg-white text-black p-3 px-10 rounded-full'>Plan To Visit</button>
    </div>
  )
}

export default Hero