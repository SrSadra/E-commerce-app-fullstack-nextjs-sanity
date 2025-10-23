"use client";

import { useThemeContext } from '@/theme/ThemeContextProvider';
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'

const HeaderMenu = () => {
  const path = usePathname();
  const headerlist = [{ src: "/", title: "Home" }, { src: "/contact", title: "Contact" }];
  const { theme } = useThemeContext();


  return (
    <div className='hidden md:inline-flex justify-center items-center capitalize font-semibold w-1/3 gap-6'>
      {headerlist?.map((header) => (
        <Link href={header.src} key={header.src} className='relative text-xl ' style={{ color: theme.palette.text.primary}}>{ header.title} <span className={`absolute w-full h-0.5 -bottom-0.5 right-0.25  ${header.src === path && "bg-primary"}`} /></Link>
      ))}
    </div>
  )
}

export default HeaderMenu
