"use client";

import CartChecklist from '@/components/CartChecklist';
import NoAccess from '@/components/NoAccess';
import { useBoundStore } from '@/store/Store';
import { useAuth, useUser } from '@clerk/nextjs';
import { Container } from '@mui/material';
import React from 'react'

const Cartpage = () => {
  const { isSignedIn } = useAuth();
  const { user } = useUser();

  return (
    <div className='pb-52 md:pb-40 md:mt-20 mt-10'>
      {isSignedIn && (<>
        <CartChecklist />
      </>) 
      // : (
      //     <NoAccess />
      // )
      }
    </div>
  )
}

export default Cartpage;
