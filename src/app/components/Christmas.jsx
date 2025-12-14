import React from 'react'
import GlobalContainer from './GlobalContainer'
import Image from 'next/image'
import picture8 from '@/images/picture8.jpeg'
import FlexCol from './FlexCol'
import GridContainer from './GridContainer'
import H2 from './Heading'

const Christmas = () => {
  return (
    <GlobalContainer>
        <GridContainer>
            <FlexCol>
                <H2>
                    <h2>CHRISTMAS.</h2>
                </H2>
                <p className='text-lg'>For the first time ever, First Church will offer SIX Christmas Eve services! We're looking forward to these two days of celebrating the Newborn King with you and your guests. Click the link to plan your Christmas!</p>
                <button className="bg-blue-950 text-white rounded-full py-3 px-10">CHRISTMAS AT FIRST CHURCH</button>
                <button className="bg-blue-950 text-white rounded-full py-3 px-10">JOIN A CHRISTMAS SERVE TEAM</button>
            </FlexCol>
            <Image src={picture8} alt='picture8' width={1000} height={1000} className='w-full rounded-xl' />
        </GridContainer>
    </GlobalContainer>
  )
}

export default Christmas