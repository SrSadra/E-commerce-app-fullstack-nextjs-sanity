"use client";

import { categoriesData } from '@/constants/footerList'
import { productVariants } from '@/constants/products'
import { Button } from '@mui/material'
import { green, teal } from '@mui/material/colors'
import Link from 'next/link'
import React, { HtmlHTMLAttributes } from 'react'


type ProductTabsProps = {
    selectedTab: string;
    setSelectedTab: React.Dispatch<React.SetStateAction<string>>
}
const ProductTabs = ({selectedTab , setSelectedTab} : ProductTabsProps & HtmlHTMLAttributes<HTMLDivElement>) => {
  return (
    <div className='flex flex-wrap items-center justify-between'>
          <div className='flex items-center justify-center gap-1.5 md:gap-4 '>
              {productVariants.map((productVar) => (
              <Button onClick={() => setSelectedTab(productVar?.value)} key={productVar.value} variant='outlined' sx={{borderRadius: 5, backgroundColor: selectedTab === productVar.value ? teal[100]: 'text.primary', color:  'primary.main'}}>{productVar.title}</Button>
          ))}</div>
          <Link href={"/shop"}>See More</Link>
    </div>
  )
}

export default ProductTabs
