"use client";

import { useBoundStore } from '@/store/Store';
import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const CartIcon = () => {
  const items = useBoundStore((state) => state.items);
  return (
    <Link href={"/cart"} className='group relative'>
          <ShoppingBag className='w-7 h-7 hover:text-primary'/>
      <span className='absolute -top-1.5 -right-1 z-20 text-sm bg-popover text-popover-foreground h-4 w-4 rounded-full flex justify-center items-center'>{items.length? items.length : 0}</span>
    </Link>
  )
}

export default CartIcon
