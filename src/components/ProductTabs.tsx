import { categoriesData } from '@/constants/footerList'
import { Button } from '@mui/material'
import { green } from '@mui/material/colors'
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
              {categoriesData.map((category) => (
              <Button onClick={() => setSelectedTab(category?.title)} key={category.title} variant='outlined' sx={{borderRadius: 5, backgroundColor: selectedTab === category.title ? green[200]: 'text.main' }}>{category.title}</Button>
          ))}</div>
          <Link href={"/shop"}>See More</Link>
    </div>
  )
}

export default ProductTabs
