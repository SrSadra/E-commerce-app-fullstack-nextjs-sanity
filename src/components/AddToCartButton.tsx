"use client";

import { MinusIcon, PlusIcon, ShoppingBag } from 'lucide-react'
import React, { HtmlHTMLAttributes, useEffect, useState } from 'react'
import { Product } from '../../sanity.types'
import { Alert, Button, colors, Snackbar, Typography } from '@mui/material'
import { PriceFormatter } from '@/lib/utils'
import { useBoundStore } from '@/store/Store';


type Props = {
    product: Product,
    hovered: boolean,
}
const AddToCartButton = ({ product, hovered, className }: Props & HtmlHTMLAttributes<HTMLDivElement>) => {
    const isOutStock = product.stock === 0;
    const [isAdded, setIsAdded] = useState(false);
    // const [sumPrice, setSumPrice] = useState<number>(0);
    const [quantity, setQuantity] = useState(0);
    //const productPrice = PriceFormatter(product.price);
    //product.price * (product.price - product.discount) / 100
    const itemCount = useBoundStore((state) => state.getItemCount(product._id));
    const { showAlert, getGroupedItems, addItem: addToCart, removeItem: removeFromCart, getItemCount } = useBoundStore();
    const groupedItems = getGroupedItems();
    const addedProducts = groupedItems.map((item) => item.product);

    useEffect(() => {
        const founded = addedProducts.find((prod) => prod._id === product._id);
        setIsAdded(!!founded);
        setQuantity(getItemCount(product._id));
    }, [addedProducts, product, getItemCount])


    const handleAddToCart = () => {
        if (product.stock as number > itemCount) {
            setIsAdded(true);
            setQuantity(1);
            addToCart(product);
            showAlert("Added to cart successfully!", "success");
        }

    }

    const handleAddQuantity = () => {
        if (itemCount < (product.stock as number)) {
            setQuantity(prev => prev + 1);
            addToCart(product);
        } else {
            showAlert('You can not add more than stock', "error");
        }
    }

    const handleRemoveQuantity = () => {
        setQuantity(prev => prev - 1);
        removeFromCart(product._id);
        if (quantity == 1) {
            setIsAdded(false);
        }
        
    }


    return (
        <>
            {!isAdded ? (
                <Button disabled={isOutStock} className='flex flex-row mb-2 mx-5' sx={{ backgroundColor: colors.teal[300], color: "text.primary" , width: "100%" }} onClick={handleAddToCart}>
                    <ShoppingBag />
                    {isOutStock ? "Not Available" : "Buy"}
                </Button>
            ) : (
                <div className='flex flex-col '>
                    <div className='flex justify-between'>
                        <Typography variant='h6'>Quantity</Typography>
                        <div className='flex flex-row gap-1'>
                            <button onClick={handleAddQuantity} disabled={itemCount >= (product.stock as number)}>
                                <PlusIcon  size={20} />
                            </button>
                            <p className='text-xl'>{quantity}</p>
                            <button onClick={handleRemoveQuantity} disabled={itemCount <= 0}>
                                <MinusIcon  size={20} />
                            </button>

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
