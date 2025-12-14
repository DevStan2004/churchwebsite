import React from 'react'
import Image from 'next/image'
import GlobalContainer from './GlobalContainer'
import picture5 from '@/images/picture5.jpeg'
import Heading from './Heading'
import GridContainer from './GridContainer'
import FlexCol from './FlexCol'

const SundayServices = () => {
  return (
    <GlobalContainer>
        <GridContainer>
            <FlexCol>
                <Heading>
                    <h5>DOWN TO EARTH</h5>
                </Heading>
                <p className='text-lg'>Because of Jesus, we have victory and light in the midst of darkness. Join us at First Church onsite or online. Sunday service times are 8:15, 9:45, & 11:15AM. Whichever you choose, we're so glad to worship with you.  </p>
            </FlexCol>
            <Image src={picture5} width={1000} height={1000} alt='picture5' className='w-full h-100 object-cover object-top' />
        </GridContainer>
    </GlobalContainer>
  )
}

export default SundayServices