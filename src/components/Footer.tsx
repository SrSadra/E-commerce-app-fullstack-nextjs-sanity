"use client";

import React from 'react'
import Container from './Container'
import FooterTop from './FooterTop'
import Logo from './Logo'
import SocialMedia from './SocialMedia'
import { categoriesData, quickLinksData } from '../constants/footerList'
import Link from 'next/link'
import { Button, Typography, useTheme } from '@mui/material'
import { token } from '@/theme/theme'


const Footer = () => {
      const theme = useTheme();
      const colors = token(theme.palette.mode);

  return (
    <footer>
      <Container>
        <FooterTop />
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-5 mx-10 '>
          <div className='space-y-4'>
            <Logo />
            <p>Lorem ipsum</p>
            <SocialMedia />
          </div>
          <div>
            <Typography variant="h5" sx={{ color: "text.secondary", fontWeight: 600 }}>Quick links</Typography>
            <ul className='space-y-2 mt-5'>
              {quickLinksData.map((link) => (
                <li key={link.title}>
                  <Typography component={Link} href={link.href} sx={{color: "text.light" , "&:hover": {color: "primary.dark"}}}>{link.title}</Typography>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Typography variant="h5" sx={{ color: "text.secondary", fontWeight: 600 }}>Categories</Typography>
            <ul className='space-y-2 mt-5'>
              {categoriesData.map((link) => (
                <li key={link.title}>
                  <Typography component={Link} href={"/category/" + link.href} sx={{ color: "text.light", "&:hover": { color: "primary.dark" } }}>{link.title}</Typography>
                </li>
              ))}
            </ul>
          </div>
          <div className='space-y-2'>
            <Typography variant="h5" sx={{ color: colors.primary[500], fontWeight: 600 }}>Newsletter</Typography>
            <Typography component={"p"} sx={{color: "text.light" , marginTop: 1}}>Subsribe to our newsletter to get latest data</Typography>
            <form className='space-y-2 mt-5'>
              <input type='email' required placeholder='Email...' className='w-full max-w-md text-lg p-2 border rounded-xl'/>
              <Button variant="contained" className='w-full max-w-md'>Subsribe!</Button>
              </form>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
