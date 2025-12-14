import React from 'react'
import GlobalContainer from './GlobalContainer'
import FlexCol from './FlexCol'
import GridContainer from './GridContainer'
import firstYear from '@/images/firstYear.jpg'
import firstKids from '@/images/firstKids.jpg'
import firstStudent from '@/images/firstStudent.jpg'
import Image from 'next/image'
import Heading from './Heading'

const Loving = () => {
  return (
    <GlobalContainer>
        <FlexCol>
            <Heading>
                <h6>LOVING JESUS FOR THE NEXT GENERATION.</h6>
            </Heading>
            <GridContainer gridCol={'grid-cols-3'}> 
                <Image src={firstYear} width={1000} height={1000} alt='first year' className='w-full rounded-xl' />
                <Image src={firstKids} width={1000} height={1000} alt='first year' className='w-full rounded-xl' />
                <Image src={firstStudent} width={1000} height={1000} alt='first year' className='w-full rounded-xl' />
            </GridContainer>
        </FlexCol>
    </GlobalContainer>
  )
}

export default Loving