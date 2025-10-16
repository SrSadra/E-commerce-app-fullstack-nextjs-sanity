"use client";

import React, { useState } from 'react'
import ProductTabs from './ProductTabs';
import { categoriesData } from '@/constants/footerList';
import { useQuery } from '@tanstack/react-query';
import { fetchCategoriesData } from '@/lib/actions';
import ProductGridSkleton from './ProductGridSkleton';
import ProductNotAvailable from './ProductNotAvailable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from "motion/react";

const ProductGrid = () => {
    // const [products, setProducts] = useState([]);
    // const [loading, setLoading] = useState(false);
    const [selectedTab, setSelectedTab] = useState(categoriesData[0]?.title || "");
    const [currentIndex, setCurrentIndex] = useState(0);

    //     const query = `*[_type == "product" && variant == $variant] | order(name asc){
    //   ...,"categories": categories[]->title
    // }`;

    //     const params = { variants: selectedTab.toLowerCase() };



    const { isLoading, error, isError, data } = useQuery<string[]>({
        queryKey: ["products", selectedTab],
        queryFn: () => fetchCategoriesData(selectedTab),
        staleTime: 2000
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
                        <button onClick={handlePrev} className='absolute rounded-full shadow p-2 left-1 top-1/2 z-30 bg-neutral-500'>
                            <ChevronLeft />
                        </button>
                        <button onClick={handleNext} className='absolute rounded-full shadow p-2 right-1 top-1/2 z-30 bg-neutral-500'>
                            <ChevronRight />
                        </button>
                        <div className='overflow-hidden'>
                                <motion.div className='flex gap-4' animate={{ x: -(currentIndex * (itemsPerRow * (448 + 16))) }}
                                    transition={{ type: "spring", stiffness: 120, damping: 20 }}>
                                    {data.map((product) => (
                                        <div key={product} className='flex items-center justify-center rounded-lg shadow'>
                                            {product}
                                        </div>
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
