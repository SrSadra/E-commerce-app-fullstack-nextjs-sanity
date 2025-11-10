import NoAccess from '@/components/NoAccess'
import WishListPage from '@/components/WishListPage'
import { currentUser } from '@clerk/nextjs/server'
import React from 'react'

const page = () => {

  return (
    <div className='pb-52 md:pb-40 md:mt-20 mt-10 mx-auto px-8'>
        <WishListPage />
    </div>
  )
}

export default page
