import React from 'react'
import GlobalContainer from './GlobalContainer'
import FlexCol from './FlexCol'
import Heading from './Heading'

const ServiceTimes = () => {
  return (
    <GlobalContainer>
        <FlexCol items={'items-center'}>
            <Heading>
                <p className="text-center">SERVICE TIMES</p>
            </Heading>
            <div className="flex md:flex-row flex-col gap-5 justify-between md:items-center md:w-[80%] w-full">
                <div className="flex flex-col gap-3 md:items-center">
                    <p className="font-semibold text-xl">SUNDAYS LIVE ONLINE</p>
                    <p className=" text-xl">8:15am | 9:45AM | 11:15AM</p>
                </div>
                <div className="flex flex-col gap-3 md:items-center">
                    <p className="font-semibold text-xl">SUNDAYS ONSITE</p>
                    <p className=" text-xl">8:15am | 9:45AM | 11:15AM</p>
                </div>
                <div className="flex flex-col gap-3 md:items-center">
                    <p className="font-semibold text-xl">REBROADCAST</p>
                    <p className=" text-xl">SUNDAYS 4:30PM | 6PM</p>
                    <p className=" text-xl">MONDAYS 7PM</p>
                </div>
            </div>
        </FlexCol>
    </GlobalContainer>
  )
}

export default ServiceTimes