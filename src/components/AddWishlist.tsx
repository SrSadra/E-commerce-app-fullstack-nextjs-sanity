import { useBoundStore } from '@/store/Store'
import { Heart } from 'lucide-react'
import React, { MouseEvent, useEffect, useState } from 'react'
import { Product } from '../../sanity.types'


type Props = {
  product: Product;
}
const AddWishlist = ({ product }: Props) => {
  const { addToFavorite, favoriteProduct, showAlert } = useBoundStore();
  //const { showAlert } = useBoundStore();// to prevents rerendering
  const [existingProduct, setExistingProduct] = useState<null | Product>(null);

  useEffect(() => {
    const productWishlist = favoriteProduct.find((prd) => prd._id === product._id);
    setExistingProduct(productWishlist || null);
  }, [favoriteProduct, product]);

  const handleAddWishlist = (e: MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    if (product._id) {
      addToFavorite(product).then(() => { // if already this product is on wishlist so it will remove it
        showAlert(existingProduct ? "Removed from wishlist" : "Added To wishlist", "success");
      })
    }
 
  }

  return (
    <div className=' rounded-full p-1 hover:cursor-pointer' onClick={handleAddWishlist}>
      <Heart className='md:text-xl text-sm transition duration-500' fill={existingProduct ? "red" : "none"} stroke={existingProduct ? 'red' : "black"} />
    </div>
  )
}

export default AddWishlist
