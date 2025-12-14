import React from 'react'
import GlobalContainer from './GlobalContainer'
import FlexCol from './FlexCol'
import Heading from './Heading'
import GridContainer from './GridContainer'
import Image from 'next/image'
import picture4 from '@/images/picture4.jpeg'

const Series = () => {
  return (
    <GlobalContainer>
        <FlexCol>
            <Heading>
                <h4>OUR CURRENT SERIES.</h4>
            </Heading>
            <GridContainer>
                <Image src={picture4} width={1000} height={1000} alt='picture4' className='w-full' />
                <FlexCol>
                    <span className='text-3xl'>DOWN TO EARTH</span>
                    <p className='text-lg'>No one could have predicted that Jesus would come in the way He did. The circumstances surrounding His birth were unexpected, scandalous, and even chaotic. But every detail of His birth was all part of God’s plan. The good news of Jesus’ birth isn’t just that He came but how He came. How Jesus came reveals why He came. The way He came reveals the true character and mission of God. Join us this month for the Christmas sermon series!</p>
                    <div className="flex item-center gap-5">
                        <button className='py-3 px-8 bg-green-500 text-white rounded-xl'>WATCH ALL SERMONS</button>
                        <button className='py-3 px-8 bg-green-500 text-white rounded-xl'>WATCH LIVE</button>
                    </div>
                </FlexCol>
            </GridContainer>
        </FlexCol>
    </GlobalContainer>
  )
}

export default Series