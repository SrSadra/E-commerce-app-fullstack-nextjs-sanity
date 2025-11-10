"use client";

import React, { HtmlHTMLAttributes } from 'react'
import { AnimatePresence, motion } from "motion/react"

const ProductNotAvailable = ({ className, productCategory }: { productCategory: string } & HtmlHTMLAttributes<HTMLDivElement>) => {
    return (
        
        <div className={`${className} flex flex-col items-center justify-center`}>
            
                <motion.div initial={{ opacity: 0, y: 0 }} animate={{ opacity: 1, y: 20 }}>
                    <h2 className='text-2xl'>No Product Available</h2>
            </motion.div>
            <AnimatePresence>
                <motion.p className='mt-4' initial={{ opacity: 0 }} animate={{ opacity: [1, 0, 1] }} exit={{ opacity: 0 }} transition={{ repeat: Infinity, delay: 1, duration: 4, type: "spring"}}>Sorry we are trying make this <span className='' style={{ color: "text.main" }}>{productCategory}</span> available...</motion.p>
            </AnimatePresence>
            </div>

    )
}

export default ProductNotAvailable
