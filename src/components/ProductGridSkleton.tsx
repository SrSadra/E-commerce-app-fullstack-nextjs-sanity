"use client";

import { Skeleton } from '@mui/material'
import React from 'react'

const ProductGridSkleton = () => {
  return (
    <div className='gap-5 flex flex-row my-10'>
          {Array.from({ length: 5 }, (_ , ind) => (
              <div key={ind} className='flex flex-col w-md'>
                  <Skeleton variant='rectangular' width={"100%"} height={210}/>
                  <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
          </div>
      ))}
    </div>
  )
}

export default ProductGridSkleton
