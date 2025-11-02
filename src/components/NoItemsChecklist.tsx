"use client";

import Image from 'next/image'
import React from 'react'
import BasketEmpty from "../../public/noitems.jpg"
import { Button, useTheme } from '@mui/material'
import Link from 'next/link'
import { motion } from "motion/react";
import Fly from "../../public/fly.jpg";
import { useThemeContext } from '@/theme/ThemeContextProvider';
import { token } from '@/theme/theme';

const NoItemsChecklist = () => {
      const theme = useTheme();
      const colors = token(theme.palette.mode);

  return (
      <div className='flex flex-col items-center justify-center'>
          <motion.div className='relative z-10 my-5' initial={{opacity: 0}} animate={{opacity: 1}}>
            <Image src={BasketEmpty} alt='basket-empty' />
        {/*fly 1 */}
        <motion.div
          className="absolute z-20 top-4 right-2"
          animate={{
            x: [0, 200, 0, -200, 0], // move left & right
            y: [0, -80, 0, 80, 0], // move up & down
            rotate: [0, 40 , 0 , -40],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image src={Fly} alt="fly-1" width={60} height={60} />
        </motion.div>

        {/*fly2*/}
        <motion.div
          className="absolute z-20 top-4 left-2"
          // initial={{
          //   x: 100,
          //   y: 100
          // }}
          animate={{
            x: [0, -200, 0, 200, 0],
            y: [0, -80, 0, 150, 0],
            rotate: [0, 40 , 0 , -40],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5, // small offset so they don't overlap perfectly
          }}
        >
          <Image src={Fly} alt="fly-2" width={60} height={60} />
        </motion.div>
          </motion.div>

      <div className='flex flex-col gap-4 justify-center items-center'>
      <div className='text-center'>
          <h2 className='font-bold text-4xl' style={{color: colors.grey[100]}}>Your Basket Is Empty</h2>
        <p className='text-xl' style={{ color: colors.grey[100] }}>try discovering new items from our variety of categories...</p>
        </div>
          <Link href={"/products"}>
          <Button className="!md:text-2xl !text-xl !py-3 !px-8">Discover Products</Button>
        </Link>
        </div>
          
    </div>
  )
}

export default NoItemsChecklist
