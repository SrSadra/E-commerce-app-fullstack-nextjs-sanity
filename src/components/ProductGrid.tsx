"use client";

import React, { useState } from 'react'
import ProductTabs from './ProductTabs';
import { useQuery } from '@tanstack/react-query';
import { fetchCategoriesData } from '@/lib/actions';
import ProductGridSkleton from './ProductGridSkleton';
import ProductNotAvailable from './ProductNotAvailable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from "motion/react";
import { productVariants } from '@/constants/products';
import { Product } from '../../sanity.types';
import ProductCard from './ProductCard';

const ProductGrid = () => {
    // const [products, setProducts] = useState([]);
    // const [loading, setLoading] = useState(false);
    const [selectedTab, setSelectedTab] = useState(productVariants[0]?.value || "");
    const [currentIndex, setCurrentIndex] = useState(0);

    //     const query = `*[_type == "product" && variant == $variant] | order(name asc){
    //   ...,"categories": categories[]->title
    // }`;

    //     const params = { variants: selectedTab.toLowerCase() };



    const { isLoading, error, isError, data } = useQuery<Product[]>({
        queryKey: ["products", selectedTab],
        queryFn: () => fetchCategoriesData(selectedTab),
        // staleTime: 2000
    });

    const itemsPerRow = 5;
    const totalProducts = data?.length || 0;
    const maxIndex = Math.ceil(totalProducts / itemsPerRow) - 1;

    const handleNext = () => {
        if (currentIndex < maxIndex) setCurrentIndex((prev) => prev + 1);
    };

    const handlePrev = () => {
        if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
    };

    return (
        <div>
            <ProductTabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
            {isLoading ? (
                <ProductGridSkleton />
            ) : (data && data?.length >= 1) ?
                (
                    <div className='relative my-10 '>
                        <button onClick={handlePrev} className='absolute rounded-full shadow p-2 left-1 top-1/3 z-30 bg-neutral-500'>
                            <ChevronLeft />
                        </button>
                        <button onClick={handleNext} className='absolute rounded-full shadow p-2 right-1 top-1/3 z-30 bg-neutral-500'>
                            <ChevronRight />
                        </button>
                        <div className='overflow-hidden px-20'>
                                <motion.div className='flex gap-4' animate={{ x: -(currentIndex * (itemsPerRow * (448 + 16))) }}
                                    transition={{ type: "spring", stiffness: 120, damping: 20 }}>
                                    {data.map((product: Product) => (
                                        <AnimatePresence key={product._id}>
                                        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} transition={{duration:1}} className='flex items-center justify-center rounded-lg shadow '>
                                            <ProductCard product={product}/>
                                            </motion.div>
                                        </AnimatePresence>
                                    ))}
                            </motion.div>
                        </div>
                    </div>
                ) : (
                    <ProductNotAvailable productCategory={selectedTab} />
                )}
        </div>
    )
}

export default ProductGrid
