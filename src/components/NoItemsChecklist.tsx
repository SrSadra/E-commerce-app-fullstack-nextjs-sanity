import Image from 'next/image'
import React from 'react'
import BasketEmpty from "public/noitems.jpg"
import { Button } from '@mui/material'
import Link from 'next/link'
import { motion } from "motion/react";
import Fly from "public/fly.jpg";

const NoItemsChecklist = () => {
  return (
      <div className='flex flex-col items-center justify-center'>
          <motion.div className='relative' initial={{opacity: 0}} animate={{opacity: 1}}>
            <Image src={BasketEmpty} alt='basket-empty' />
              <motion.div className="absolute">
                  <Image src={Fly} alt='fly-flying-1'/>
            </motion.div>
          </motion.div>

          <h1>Your Basket Is Empty</h1>
          <p>try discovering new items from our variety of categories...</p>
          <Link href={"/products"}>
              <Button>Discover Products</Button>
          </Link>
          
    </div>
  )
}

export default NoItemsChecklist
