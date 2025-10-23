"use client";

import { useThemeContext } from '@/theme/ThemeContextProvider';
import { useTheme } from '@mui/material';
import React, { HtmlHTMLAttributes } from 'react'

const HeaderLayout = ({ children }: HtmlHTMLAttributes<HTMLHeadElement>) => {
    const {theme} = useThemeContext();

  return (
      <header className='py-5  drop-shadow-2xl' style={{ backgroundColor: theme.palette.primary.main}}>
      {children}
    </header>
  )
}

export default HeaderLayout
