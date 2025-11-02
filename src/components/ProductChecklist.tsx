"use client";

import Image from 'next/image'
import React, { HtmlHTMLAttributes } from 'react'
import { Product } from '../../sanity.types'
import { urlFor } from '@/sanity/lib/image'
import AddWishlist from './AddWishlist'
import { Add, Delete, Info, Remove } from '@mui/icons-material'
import { Tooltip, Typography, useTheme } from '@mui/material'
import { token } from '@/theme/theme'
import NoImage from "../../public/no-image.jpg"
import { red } from '@mui/material/colors'
import { useBoundStore } from '@/store/Store'
import QuantityAddRemoveButtons from './QuantityAddRemoveButton';
import Link from 'next/link';

type Props = {
    product: Product,
    quantity: number
}

const ProductChecklist = ({ product , quantity }: Props & HtmlHTMLAttributes<HTMLDivElement>) => {
    const theme = useTheme();
    const colors = token(theme.palette.mode);
    const { deleteCartProduct , showAlert } = useBoundStore();

    const handleRemoveProductCart = () => {
        // event.preventDefault();
        deleteCartProduct(product._id);
        showAlert(`${product.name} Removed From list succsessfully`, "success");
    }


    return (
        <div className='flex justify-between border-b py-3 border-neutral-400 last:border-0'>
            <div className='flex flex-col'>
            <div className='flex gap-5'>
                <div className='mb-2'>
                    
                        <Link href={`/product/${product?.slug?.current}`}>
                            <Image
                                src={product.images ? urlFor(product.images[0])?.url() : NoImage}
                                alt={"product image"}
                                loading="lazy"
                                width={120}
                                height={200}
                                className="rounded-md w-full h-auto"
                            />
                        </Link>
                    
                </div>
                <div className='flex flex-col gap-1'> {/*product infos */}
                    <h2 className='text-xl font-semibold line-clamp-1'>{product.name}</h2>
                    <p className='text-sm capitalize'>variant <span className='font-semibold'>{product.variant}</span></p>
                </div>
                </div>
                <div className='flex gap-2'>
                    <AddWishlist product={product} />
                    {/* <Link
                      href={`/product/${product.slug?.current}`}
                      className=""
                  > */}
                    <Info className='p-1 rounded-full  ' sx={{ fontSize: 30, backgroundColor: colors.grey[900], ":hover": { backgroundColor: colors.grey[700] } }} />
                    {/* </Link > */}
                    <Tooltip title="Remove Product From Cart" slotProps={{
                        tooltip: {
                            sx: {
                                backgroundColor: red[500]
                            }
                        }
                    }}>
                        <div onClick={handleRemoveProductCart}>
                            <Delete className='p-1 rounded-full  ' sx={{ fontSize: 30, backgroundColor: colors.grey[900], ":hover": { backgroundColor: colors.grey[700] } }} />
                        </div>
                    </Tooltip>
                </div>
                </div>
            <div className='flex items-end'> {/*price and dec inc */}
                <div className='flex flex-col justify-center items-center gap-1.5'> {/*price and dec inc */}
                    <h5 className='uppercase font-semibold text-center lg:text-xl text-lg' >{(product.price && product.discount !== undefined) ? ((product.price * (100 - product.discount) / 100) * quantity) : 0}$</h5>
                    <QuantityAddRemoveButtons product={product} />
                </div>
            </div>
        </div>
    )
}

export default ProductChecklist
