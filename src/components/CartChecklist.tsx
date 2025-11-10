"use client";

import { useBoundStore } from '@/store/Store'
import React from 'react'
import NoItemsChecklist from './NoItemsChecklist';
import { MoreVert, ShoppingBag } from '@mui/icons-material';
import ProductChecklist from './ProductChecklist';
import { token } from '@/theme/theme';
import { useTheme } from '@mui/material';
import ChecklistSummary from './ChecklistSummary';

const CartChecklist = () => {
      const theme = useTheme();
      const colors = token(theme.palette.mode);

    const { getGroupedItems, getItemCount } = useBoundStore();
    const groupedItems = getGroupedItems();
  return (
    <div className='mx-auto max-w-screen px-8'>
      {groupedItems.length > 0 ? (
        <>
        <div className='felx flex-col '>
          <div className='flex items-center'>
            <ShoppingBag sx={{scale: 1.2}}/>
            <h2 className='md:text-4xl text-2xl'>Shopping Bag</h2>
          </div>
          <h3>{groupedItems.length} Items</h3>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 md:gap-4 my-10'>
          <div className='md:col-span-2 rounded-xl lg:p-3 p-2' style={{backgroundColor: colors.grey[800]}}> {/*items */}
            <div className='flex justify-end'>{/*items option */}
              <MoreVert />
            </div>
            <div>
              {groupedItems.map((product) => {
                const { product: tmp } = product;
                const quantity = getItemCount(tmp._id);
                return <ProductChecklist product={tmp} quantity={quantity} key={tmp._id} />
              })}
              </div>
          </div>
            <div>
              <ChecklistSummary />
          </div>
        </div>
      </>) : (
              <NoItemsChecklist />
      )}
    </div>
  )
}

export default CartChecklist
