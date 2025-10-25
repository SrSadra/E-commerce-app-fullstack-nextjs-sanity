"use client";

import NoAccess from '@/components/NoAccess';
import { useAuth, useUser } from '@clerk/nextjs';
import { Container } from '@mui/material';
import React from 'react'

const Cartpage = () => {
  const { isSignedIn } = useAuth();
  const { user } = useUser();

  return (
    <div className='pb-52 md:pb-10'>
      {isSignedIn ? (<Container>
        <p>cart page</p>
      </Container>) : (
          <NoAccess />
      )}
    </div>
  )
}

export default Cartpage;
