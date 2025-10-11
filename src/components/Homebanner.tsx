"use client";

import React from 'react'
import Carousel from "react-material-ui-carousel";
import CarouselItem from './CarouselItem';
import Mountain from "../../public/a.jpg";


const items = [
  {
    name: "Beautiful Mountains",
    description: "Experience the serene beauty of nature.",
    image: Mountain
  },
  // {
  //   name: "Calm Ocean",
  //   description: "Relax by the endless blue waters.",
  //   image: "https://source.unsplash.com/random/800x400?ocean"
  // },
  // {
  //   name: "Misty Forest",
  //   description: "Breathe the fresh air of the green woods.",
  //   image: "https://source.unsplash.com/random/800x400?forest"
  // }
];
const Homebanner = () => {
  return (
    <Carousel className='h-80 my-16 md:py-0 rounded-lg mx-10 lg:mx-24' fullHeightHover={false} indicators={true} animation='slide' duration={400}>
      {items.map((item) => (
        <div key={item.name} className='h-full'>
          <CarouselItem key={item.name} item={item} />
          </div>
        ))}
      </Carousel>
  )
}

export default Homebanner;
