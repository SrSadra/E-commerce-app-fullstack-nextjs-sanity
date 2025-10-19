import React from 'react'
import Homebanner from './Homebanner';
import ProductGrid from './ProductGrid';
// import getQueryClient from '@/lib/queryClient';
import { categoriesData } from '@/constants/footerList';
import { fetchCategoriesData } from '@/lib/actions';
import {dehydrate, HydrationBoundary} from "@tanstack/react-query"
import { getQueryClient } from '@/lib/queryClient';
import { productVariants } from '@/constants/products';

const Main = async () => {
  const defaultVariant = productVariants[0].value || "";
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(
    {
      queryKey: ["products", defaultVariant],
      queryFn: () => fetchCategoriesData(defaultVariant)
    }
  )
  return (
    <div className='mx-10 lg:mx-24'>
      <Homebanner />
      <div className='py-12'>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <ProductGrid />
          </HydrationBoundary>
      </div>
    </div>
  )
}

export default Main;
