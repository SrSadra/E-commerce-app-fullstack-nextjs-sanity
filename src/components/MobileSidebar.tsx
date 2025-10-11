"use client";

import React from 'react'
import Logo from './Logo'
import { CrossIcon, X } from 'lucide-react'
import { headerlist } from '@/constants/headerList'
import Link from 'next/link'
import SocialMedia from './SocialMedia'
import { useOutsideClick } from '@/hooks'

type sidebarProps = {
    onClose: () => void
}

const MobileSidebar: React.FC<sidebarProps> = ({ onClose }) => {
    const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);

    return (
        <div className='z-50 fixed left-0 w-full h-screen inset-y-0 backdrop-blur-md text-neutral-700'>
            <div ref={sidebarRef} className='h-screen p-10 flex flex-col gap-5 bg-neutral-700'>
                <div className='flex justify-between'>
                    <Logo />
                    <button onClick={onClose}>
                        <X className='hover:text-primary'/>
                    </button>
                </div>
                <div className='flex flex-col space-y-3.5 font-semibold tracking-wide'>
                    {
                        headerlist.map((header) => (
                            <Link href={header.src} key={header.title} className='hover:text-primary'>{header.title}</Link>
                        ))
                    }
                </div>
                <div className='flex gap-5'>
                    <SocialMedia />
                </div>
            </div>
        </div>
    )
}

export default MobileSidebar
