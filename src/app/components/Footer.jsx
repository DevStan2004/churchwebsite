import React from 'react'
import GlobalContainer from './GlobalContainer'
import FlexCol from './FlexCol'
import Link from 'next/link'

const Footer = () => {
  return (
    <GlobalContainer>
        <div className="flex justify-between md:flex-row flex-col gap-5 border-t border-gray-300">
            <FlexCol>
                <span className="text-2xl font-bold">
                    ABOUT
                </span>
                <div className="flex flex-col gap-2">
                    <Link href={'#'}>Home</Link>
                    <Link href={'#'}>Who We Are</Link>
                    <Link href={'#'}>Take A Next Step</Link>
                    <Link href={'#'}>Leaders</Link>
                </div>
            </FlexCol>
            <FlexCol>
                <span className="text-2xl font-bold">
                    RESOURCES
                </span>
                <div className="flex flex-col gap-2">
                    <Link href={'#'}>Watch</Link>
                    <Link href={'#'}>Events</Link>
                    <Link href={'#'}>Forms</Link>
                    <Link href={'#'}>MyFC (CCB)</Link>
                    <Link href={'#'}>Employment</Link>
                    <Link href={'#'}>TV Program</Link>
                    <Link href={'#'}>Bible Study Tools</Link>
                </div>
            </FlexCol>
            <FlexCol>
                <span className="text-2xl font-bold">
                    MINISTRIES
                </span>
                <div className="flex flex-col gap-2">
                    <Link href={'#'}>Care</Link>
                    <Link href={'#'}>First Years</Link>
                    <Link href={'#'}>First Kids</Link>
                    <Link href={'#'}>First Students</Link>
                    <Link href={'#'}>Groups</Link>
                    <Link href={'#'}>LOVE918</Link>
                    <Link href={'#'}>Global Outreach</Link>
                </div>
            </FlexCol>
            <FlexCol items={'md:items-end'}>
                <span className="text-2xl font-bold">
                    Office Info
                </span>
                <div className="flex flex-col gap-2 md:items-end">
                    <Link href={'#'}>10100 N. Garnett Rd.</Link>
                    <Link href={'#'}>Owasso, OK 74055</Link>
                    <Link href={'#'}>Call: (918) 272-9551</Link>
                    <Link href={'#'}>Email: office@firstchurchchok.com</Link>
                    <Link href={'#'}>Privacy Policy</Link>
                </div>
            </FlexCol>
        </div>
    </GlobalContainer>
  )
}

export default Footer