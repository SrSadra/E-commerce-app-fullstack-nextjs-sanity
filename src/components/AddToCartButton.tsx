"use client";

import { MinusIcon, PlusIcon, ShoppingBag } from 'lucide-react'
import React, { HtmlHTMLAttributes, useState } from 'react'
import { Product } from '../../sanity.types'
import { Alert, Button, Snackbar, Typography } from '@mui/material'
import { PriceFormatter } from '@/lib/utils'
import { useBoundStore } from '@/store/Store';


type Props = {
    product: Product,
    hovered: boolean,
}
const AddToCartButton = ({ product, hovered }: Props & HtmlHTMLAttributes<HTMLDivElement>) => {
    const isOutStock = product.stock === 0;
    const [isAdded, setIsAdded] = useState(false);
    // const [sumPrice, setSumPrice] = useState<number>(0);
    const [quantity, setQuantity] = useState(0);
    //const productPrice = PriceFormatter(product.price);
    //product.price * (product.price - product.discount) / 100
    const addToCart = useBoundStore((state) => state.addItem);
    const itemCount = useBoundStore((state) => state.getItemCount(product._id));
    const { showAlert } = useBoundStore();


    const handleAddToCart = () => {
        console.log('it', itemCount);
        console.log('st', product.stock);
        
        
        if (product.stock as number > itemCount) {
            setIsAdded(true);
            setQuantity(1);
            addToCart(product);
            showAlert("Added to cart successfully!", "success");
        }

    }

    const handleAddQuantity = () => {
        setQuantity(prev => prev + 1);
    }

    const handleRemoveQuantity = () => {
        if (quantity == 1) {
            
        }
        setQuantity(prev => prev - 1);
    }


    return (
        <>
            {!isAdded ? (
                <Button disabled={isOutStock} className='flex flex-row mb-2 mx-5' sx={{ backgroundColor: "text.secondary", color: "text.main" }} onClick={handleAddToCart}>
                    <ShoppingBag />
                    {isOutStock ? "Not Available" : "Buy"}
                </Button>
            ) : (
                <div className='flex flex-col '>
                        <div className='flex justify-between'>
                            <Typography variant='h6'>Quantity</Typography>
                            <div className='flex flex-row gap-1'>
                                <PlusIcon onClick={handleAddQuantity} size={20}/>
                                <p className='text-xl'>{quantity}</p>
                                <MinusIcon onClick={handleRemoveQuantity} size={20}/>
                            </div>
                        </div>
                        <div className='flex justify-between'>
                            <Typography variant='h6' className='uppercase'>Sum</Typography>
                            <Typography variant='h6' className='uppercase'>{(product.price && product.discount !== undefined) ? ((product.price * (100 - product.discount) / 100) * quantity) : 0}$</Typography>
                        </div>
                </div>
            )}
        </>
    )
}

export default AddToCartButton
