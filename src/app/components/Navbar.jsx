'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import churchlogo from '@/images/churchlogo.png'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [activeNav, setActiveNav] = useState(false)
  return (
    <div className='flex items-center justify-between bg-white shadow px-5 fixed w-full top-0 left-0 py-2'>        
        <div className="w-20">
            <Image src={churchlogo} width={1000} height={1000} alt='churchlogo' className='w-full' />
        </div>
        <ul className={`flex md:flex-row flex-col md:justify-start justify-center top-0 items-center gap-10 md:relative fixed left-0 bg-white md:h-auto ${activeNav ? '-translate-y-0' : '-translate-y-300 md:-translate-y-0'} h-[100svh] md:w-auto w-full transition-transform duration-200 ease-in-out`}>
            <div onClick={(() => setActiveNav(false))} className="flex justify-center items-center rounded-full h-8 w-8 cursor-pointer md:hidden bg-[#0000006f] absolute right-5 top-5">
              <X color='white' />
            </div>
            <li><Link href={'#'}>PLAN A VISIT</Link></li>
            <li><Link href={'#'}>GIVE</Link></li>
            <li><Link href={'#'}>EVENTS</Link></li>
            <li><Link href={'#'}>WATCH</Link></li>
        </ul>
        <Menu onClick={(() => setActiveNav(true))} className='cursor-pointer md:hidden' strokeWidth={1} size={30} />
    </div>
  )
}

export default Navbar