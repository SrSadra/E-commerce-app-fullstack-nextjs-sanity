'use client';

import { Button, Paper, Typography } from '@mui/material';
import Image, { StaticImageData } from 'next/image';
import React, { HtmlHTMLAttributes } from 'react'


type CarouselItemType = {
    name: string;
    description: string;
    image: StaticImageData;
}
const CarouselItem = (props: {item : CarouselItemType } & HtmlHTMLAttributes<HTMLDivElement>) => {
    const {item} = props;
  return (
    <Paper sx={{position: "relative" , overflow: "hidden" , borderRadius: 2}}>
          <Image src={item.image} alt={item.name} className='w-full h-80 object-cover' />
          <div className='absolute bottom-2 left-2'>
        <Typography variant='h3'>{item.name}</Typography>
        {/*gutterbottom adds bottom margin from this text */}
              <Typography variant='h5' gutterBottom>{item.description}</Typography>
              <Button
                  variant="contained"
                  sx={{ mt: 1 }}
              >
                  Learn More
              </Button>
          </div>
    </Paper>
  )
}

export default CarouselItem;
