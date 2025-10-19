"use client";

import { StarIcon } from 'lucide-react';
import React, { useState } from 'react'

const ProductRatingStar = () => { 
    const [hoveredStar, setHoveredStart] = useState <number | null> (null);
    const [selectedRating, setSelectedRating] = useState<number | null>();

    const handleClick = (rate: number) => {
        setSelectedRating(rate);
        //posting to back
    }

  return (
      <div className='flex items-center'>
          {[...Array(5)].map((_, ind) => {
              const isActive = // being active to be yellow
                  hoveredStar !== null
                      ? (ind ) <= hoveredStar
                      : (ind ) < (selectedRating ?? 0);
              return (
                  <StarIcon
                      key={ind} className={`cursor-pointer transition-colors duration-150 ${isActive ? "text-yellow-400 fill-yellow-400" : "text-gray-400"}`}
                      onClick={() => handleClick(ind + 1)}
                      onMouseEnter={() => setHoveredStart(ind)}
                      onMouseLeave={() => setHoveredStart(null)}
                  />
              )
          })}
      </div>
  )
}

export default ProductRatingStar
