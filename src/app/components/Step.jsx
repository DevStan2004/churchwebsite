import React from 'react'
import GlobalContainer from './GlobalContainer'
import picture6 from '@/images/picture6.jpeg'
import picture7 from '@/images/picture7.jpeg'
import picture8 from '@/images/picture8.jpeg'
import GridContainer from './GridContainer'
import H2 from './Heading'
import { Compass, Group, GroupIcon, Hand, Handshake } from 'lucide-react'

const Step = () => {
  return (
    <GlobalContainer>
        <div className="flex md:flex-row flex-col justify-between items-start mb-10">
            <H2>
                <span>TAKE THE NEXT STEP.</span>
            </H2>
        </div>
        <GridContainer gridCol={'md:grid-cols-3'}>
            <div className="flex flex-col gap-3 items-center">
                <div className="rounded-2xl w-full flex md:p-5 p-3 items-end h-40" style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5)),url(${picture6.src})`
                }}>
                    <div className="flex gap-2 items-center">
                        <div className="flex items-center gap-3">
                            <Compass color='white' strokeWidth={1} size={30} />
                            <span className='text-3xl text-white font-bold'>DISCOVER FIRST CHURCH</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3 items-center">
                <div className="rounded-2xl w-full flex md:p-5 p-3 items-end h-40" style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5)),url(${picture7.src})`
                }}>
                    <div className="flex items-center gap-3">
                        <GroupIcon color='white' strokeWidth={1} size={30} />
                        <span className='text-3xl text-white font-bold'>SMALL GROUPS</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3 items-center">
                <div className="rounded-2xl w-full flex md:p-5 p-3 items-end h-40" style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5)),url(${picture8.src})`
                }}>
                    <div className="flex items-center gap-3">
                        <Handshake color='white' strokeWidth={1} size={30} />
                        <span className='text-3xl text-white font-bold'>SERVE</span>
                    </div>
                </div>
            </div>
        </GridContainer>
    </GlobalContainer>
  )
}

export default Step