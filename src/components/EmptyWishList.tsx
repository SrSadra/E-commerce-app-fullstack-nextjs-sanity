import { Button } from '@mui/material'
import Image from 'next/image'
import React from 'react'

const EmptyWishList = () => {
  return (
    <div className='flex flex-col items-center justify-center gap-5'>
          <Image src={""} alt='empty-wishlist' />
          <h2>Your Wishlist is empty</h2>
          <p>Try to add some products to your wishlist</p>
          <Button>Continue Shopping</Button>
    </div>
  )
}

export default EmptyWishList
