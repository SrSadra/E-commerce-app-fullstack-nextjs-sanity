"use client";

import { useThemeContext } from '@/theme/ThemeContextProvider';
import { useTheme } from '@mui/material';
import React, { HtmlHTMLAttributes } from 'react'

const HeaderLayout = ({ children }: HtmlHTMLAttributes<HTMLHeadElement>) => {
    const {theme} = useThemeContext();

  return (
    <header className='fixed py-5 top-0 left-0 w-full drop-shadow-2xl  z-50' style={{ backgroundColor: theme.palette.primary.main}}>
      {children}
    </header>
  )
}

export default HeaderLayout
