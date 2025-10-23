"use client";

import React from 'react'
import { internalGroqTypeReferenceTo, Product } from '../../sanity.types'
import AddWishlist from './AddWishlist'
import Link from 'next/link'
import { Info, StarIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import ProductRatingStar from './ProductRatingStar'
import { Typography } from '@mui/material'
import AddToCartButton from './AddToCartButton'
import { useThemeContext } from '@/theme/ThemeContextProvider';

const ProductCardInfo = ({ product, hovered }: { product: Product, hovered: boolean }) => {
    const { theme, mode } = useThemeContext();
    return (
        <motion.div
            initial={{ y: "70%"}}
            animate={hovered ? { y: 0 } : { y: "70%" }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="absolute bottom-0 left-0 w-full h-full hover:backdrop-blur-md justify-between p-4 rounded-md"
            style={{ backgroundColor: mode === "light"? theme.palette.grey[100] : theme.palette.grey[800]}}
        >
            <div className='flex flex-col'>
                <Typography component={"h4"} variant='h4' className=' font-semibold max-w-xl' sx={{ color: 'primary.secondary' }}>{product.name}</Typography>
                {product.price != null && product.discount && product.discount !== 0 ? (
                    <div className="flex justify-between items-center mt-2">
                        <p className="line-throughmd:text-md text-xs" style={{ color: mode === "light" ? theme.palette.grey[700] : theme.palette.grey[300] }}>
                            ${product.price}
                        </p>
                        <p className="text-red-600 font-semibold md:text-md text-xs">
                            ${(product.price * (100 - product.discount)) / 100}
                        </p>
                    </div>
                ) : (
                    <div>
                            <p className="md:text-lg text-xs" style={{ color: mode === "light" ? theme.palette.grey[700] : theme.palette.grey[300] }}>{product.price}$</p>
                            
                    </div>
                )}

                {product.stock as number === 0 ? <p className='bg-red-500'>Not Available</p> : (product.stock as number < 5 && <p>Only {product.stock} Left</p>)}
                
                <AddToCartButton product={product} hovered={hovered} />
            </div>
            <AnimatePresence>
            {hovered && (
                <motion.div initial={{ opacity: 0, height: 0 }}
                        animate={{opacity: 1 , height: "auto"}}
                        exit={{opacity: 0 , height: 0}}
                        transition={{ duration: 0.3 }}
                        className='flex flex-col gap-2 text-xl'
            >
                        <p></p>
                        <p>dahdajk</p>
                        {product.categories && (
                            <p className='uppercase line-clamp-1 text-xs'>
                                {product.categories?.map((cat) => cat).join(', ')}
                            </p>
                        )} 
                
            </motion.div>
                )} 
                </AnimatePresence>
            {/* Bottom Section */}
            <div className="absolute top-4 right-2">
                <div className='flex flex-col items-center justify-center'>
                <AddWishlist product={product}/>
                <Link
                    href={`/product/${product.slug?.current}`}
                    className="p-1 rounded-full bg-neutral-300 hover:bg-neutral-400 transition"
                >
                        <Info className='md:text-xl text-sm' />
                    </Link >
                    </div>
            </div>
            

            <motion.div className='fixed bottom-4 left-2'>
                <ProductRatingStar />
                <p>reviews (<span>{}</span>)</p>
            </motion.div>

        </motion.div>
    )
}

export default ProductCardInfo
