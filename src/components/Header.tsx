"use client";

import React from 'react'
import Container from './Container'
import Logo from './Logo'
import HeaderMenu from './HeaderMenu'
import Searchbar from './Searchbar'
import CartIcon from './CartIcon'
import MobileHeader from './MobileHeader'
import { currentUser } from '@clerk/nextjs/server'
import { ClerkLoaded, SignedIn, useUser } from '@clerk/nextjs'
import SignIn from './SignIn'
import ToggleColorButton from './ToggleColorButton'
import HeaderLayout from './HeaderLayout'

const Header = () => {
  const { user, isSignedIn } = useUser();

  return (
    <HeaderLayout>
      <Container className='flex justify-between items-center mx-4'>
        <div className='flex justify-start items-center gap-2.5 md:gap-0'>
          <MobileHeader />
          <Logo />
        </div>
        
        <HeaderMenu />
        <ToggleColorButton />
        <div className='flex w-auto md:w-1/3 items-center justify-end gap-6'>
          <Searchbar />
          <CartIcon />
          <ClerkLoaded> {/*guarntees if clerk object is loaded. */}
            <SignedIn>
              <button>{user?.username}</button>
            </SignedIn>
            {!user && (<SignIn />)}
          </ClerkLoaded>
        </div>
      </Container>
    </HeaderLayout>
  )
}

export default Header
