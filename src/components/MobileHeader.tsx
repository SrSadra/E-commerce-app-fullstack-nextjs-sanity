"use client";

import { AlignLeft, HamburgerIcon } from 'lucide-react'
import React, { useState } from 'react'
import MobileSidebar from './MobileSidebar'

const MobileHeader = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            <button className='md:hidden' onClick={() => setSidebarOpen(true)}>
                <AlignLeft />
            </button>
            {sidebarOpen && (
                <div className='md:hidden'>
                    <MobileSidebar onClose={() => setSidebarOpen(false)} />
                </div>
            )}
        </>
    )
}

export default MobileHeader
