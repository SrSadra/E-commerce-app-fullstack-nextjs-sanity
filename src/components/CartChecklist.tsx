import { useBoundStore } from '@/store/Store'
import React from 'react'
import NoItemsChecklist from './NoItemsChecklist';

const CartChecklist = () => {
    const { getGroupedItems } = useBoundStore();
    const groupedItems = getGroupedItems();
  return (
    <div>
          {groupedItems.length > 0 ? (<div>products</div>) : (
              <NoItemsChecklist />
      )}
    </div>
  )
}

export default CartChecklist
