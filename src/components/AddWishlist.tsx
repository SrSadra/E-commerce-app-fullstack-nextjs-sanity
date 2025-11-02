"use client";

import { useBoundStore } from '@/store/Store'
import React, { MouseEvent, useEffect, useState } from 'react'
import { Product } from '../../sanity.types'
import { Favorite } from '@mui/icons-material';
import { IconButton, Tooltip, useTheme } from '@mui/material';
import { token } from '@/theme/theme';
import { red } from '@mui/material/colors';


type Props = {
  product: Product;
}
const AddWishlist = ({ product }: Props) => {
  const { addToFavorite, favoriteProduct, showAlert } = useBoundStore();
  //const { showAlert } = useBoundStore();// to prevents rerendering
  const [existingProduct, setExistingProduct] = useState<null | Product>(null);
  const theme = useTheme();
  const colors = token(theme.palette.mode);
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
    <Tooltip title="Add To Your Favorite">
    <div className=' rounded-full hover:cursor-pointer' onClick={handleAddWishlist}>
        <Favorite className='p-1 rounded-full  ' sx={{ fontSize: 30, backgroundColor: colors.grey[900], fill: existingProduct ? red[500] :colors.grey[900] , stroke: colors.grey[100], ":hover": { backgroundColor: colors.grey[700] } }} stroke={existingProduct ? 'red' : "black"} />
      </div>
      </Tooltip>
  )
}

export default AddWishlist
