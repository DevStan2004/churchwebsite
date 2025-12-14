import React from 'react'
import Heading from './Heading'
import GridContainer from './GridContainer'
import FlexCol from './FlexCol'
import Image from 'next/image'
import picture6 from '@/images/picture6.jpeg'
import GlobalContainer from './GlobalContainer'

const Camp = () => {
  return (
    <GlobalContainer>
        <GridContainer>
            <FlexCol>
                <Heading>
                    <h6>BASE CAMP GROUPS.</h6>
                </Heading>
                <p className='text-lg'> <span className="font-semi-bold">Base Camp</span> is the starting point for everyone new to small groups. Whether you've been attending First Church for a while or are brand new to worshiping with us, we believe in the power of learning and doing life together in community. Click the link to let us know you're interested in a Base Camp small group!</p>
                <button className='py-3 px-8 bg-green-500 text-white rounded-xl'>LEARN MORE</button>
                <button className='py-3 px-8 bg-green-500 text-white rounded-xl'>BIBLE STUDY RESOURCES</button>
            </FlexCol>
            <Image src={picture6} width={1000} height={1000} alt='picture4' className='w-full' />
        </GridContainer>
    </GlobalContainer>
  )
}

export default Camp