import { useAuth } from '@clerk/nextjs';
import React from 'react'

const Cartpage = () => {
    const { isSignedIn } = useAuth();

  return (
    <div className='pb-52 md:pb-10'>
      
    </div>
  )
}

export default Cartpage;
