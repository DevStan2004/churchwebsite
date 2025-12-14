import React from 'react'
import GlobalContainer from './GlobalContainer'
import FlexCol from './FlexCol'
import Heading from './Heading'
import GridContainer from './GridContainer'
import Image from 'next/image'
import instagram from '@/images/instagram.jpg'
import facebook from '@/images/facebook.jpg'
import youtube from '@/images/youtube.jpg'
import spotify from '@/images/spotify.jpg'

const StayConnected = () => {
  return (
    <GlobalContainer>
        <FlexCol>
            <Heading>
                <span>STAY CONNECTED</span>
            </Heading>
            <GridContainer>
                <GridContainer gridCol={'grid-cols-2'}>
                    <Image src={facebook} width={1000} height={1000} alt='facebook' className='rounded-xl' />
                    <Image src={instagram} width={1000} height={1000} alt='instagram' className='rounded-xl' />
                    <Image src={youtube} width={1000} height={1000} alt='youtube' className='rounded-xl' />
                    <Image src={spotify} width={1000} height={1000} alt='spotify' className='rounded-xl' />
                </GridContainer>
                <div className="flex flex-col gap-2 w-full">
                    <p className="font-semibold text-xl">
                        GET UPDATES AND HELPFUL CONTENT EVERYSATURDAY WITH OUR WEEKLY EMAIL.
                    </p>
                    <p className="ms-auto"><span className="text-red-500">*</span>indicates required</p>
                    <form action="">
                        <FlexCol>
                            <label htmlFor="email" className='w-full flex flex-col gap-2'>
                                <p>
                                    Email Address <span className='text-red-500'>*</span>
                                </p>
                                <input type="email" className='w-full p-3 outline-none border border-gray-300 rounded-lg' required  />
                            </label>
                            <label htmlFor="email" className='w-full flex flex-col gap-2'>
                                <p>
                                    First Name <span className='text-red-500'>*</span>
                                </p>
                                <input type="email" className='w-full p-3 outline-none border border-gray-300 rounded-lg' required  />
                            </label>
                            <label htmlFor="email" className='w-full flex flex-col gap-2'>
                                <p>
                                    Last Name <span className='text-red-500'>*</span>
                                </p>
                                <input type="email" className='w-full p-3 outline-none border border-gray-300 rounded-lg' required  />
                            </label>
                            <button className='rounded px-7 py-1 text-white bg-gray-500'>Subscribe</button>
                        </FlexCol>
                    </form>
                </div>
            </GridContainer>
        </FlexCol>
    </GlobalContainer>
  )
}

export default StayConnected