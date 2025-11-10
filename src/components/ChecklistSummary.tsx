"use client";

import { fetchDeliveryAddresses } from '@/lib/actions';
import { PriceFormatter } from '@/lib/utils';
import { useBoundStore } from '@/store/Store';
import { token } from '@/theme/theme';
import { Button, Card, CardContent, CardHeader, Divider, FormControlLabel, Radio, RadioGroup, useTheme } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import AddressLoadingSkleton from './AddressLoadingSkleton';

const ChecklistSummary = () => {
  const { getSubTotalPrice, getTotalPrice } = useBoundStore();
  const theme = useTheme();
  const colors = token(theme.palette.mode);

  const { error, isError, isLoading, data } = useQuery({
    queryKey: ["delivery-addresses"],
    queryFn: () => fetchDeliveryAddresses(),
    staleTime: 3000
  });

  //use mutate to change address

  return (
    <>
      <div> {/* medium and up view */}
        <div className='md:col-span-1'>
          <div className='hidden md:inline-block w-full rounded-xl p-6' style={{ backgroundColor: colors.grey[800] }}>
            <h2 className='font-semibold text-2xl mb-2' style={{color: colors.primary[300]}}>Order summary</h2>
            <div className='space-y-2'>
              <div className='flex items-center justify-between'>
                <span>Total </span>
                <p>{PriceFormatter(getSubTotalPrice())}</p>
              </div>
              <div className='flex items-center justify-between'>
                <span>Discount </span>
                <p>{PriceFormatter(getSubTotalPrice() - getTotalPrice())}</p>
              </div>
              <Divider />
              <div className='flex items-center justify-between my-4 font-bold lg:text-xl text-lg'>
                <span>Checkout Price </span>
                <p>{PriceFormatter(getTotalPrice())}</p>
              </div>
              <Button
                variant="contained"
                className="w-full"
                sx={{
                  borderRadius: 2,
                  fontSize: {
                    sm: 18, // small screen
                    md: 22, // medium screen
                    lg: 30, // large screen
                  },
                }}
              >
                {"Purchase"}
              </Button>
            </div>
          </div>
        </div>
        {isLoading && (<div className='mt-2'>
          <AddressLoadingSkleton />
        </div>)}
        {data && (
          <div className='mt-2 '> {/* adress selection  skleton should be added*/}
            <Card sx={{borderRadius: 3}}>
              <CardHeader title="Delivery Address" sx={{padding: 1}}/>
              <CardContent sx={{paddingY: 0}}>
                <RadioGroup defaultValue={data.defaultAddress._id}>
                  {data.addresses.map((add) => (
                    <div key={add._id} className='flex flex-col my-2 hover:cursor-pointer' >
                      <FormControlLabel value={add._id} control={<Radio />} label={add.name} />
                      {/* <label
                        htmlFor={`address-${add?._id}`}
                        className="grid gap-1.5 flex-1"
                      > */}
                        {/* <span className="font-semibold">
                          {add?.name}
                        </span> */}
                        <span className="text-sm" style={{color: colors.grey[500]}}>
                          {add.address}, {add.city},{" "}
                          {add.state} {add.zip}
                        </span>
                      {/* </label> */}
                    </div>
                  ))}
                </RadioGroup>
                <Button variant="outlined" className="w-full mt-4">
                  Add New Address
                </Button>
              </CardContent>
            </Card>
        </div>
        )} 
      </div>
      <div className='md:hidden fixed bottom-0 left-0 w-full py-2 px-10' style={{ backgroundColor: colors.grey[500] }}> {/*mobile view */}
        <div>
          <h2 className='font-semibold text-2xl mb-2' style={{ color: colors.primary[300] }}>Order Summary</h2>
          <div className='space-y-2'>
            <div className='flex items-center justify-between'>
              <span>Total </span>
              <p>{PriceFormatter(getSubTotalPrice())}</p>
            </div>
            <div className='flex items-center justify-between'>
              <span>Discount </span>
              <p>{PriceFormatter(getSubTotalPrice() - getTotalPrice())}</p>
            </div>
            <Divider />
            <div className='flex items-center justify-between my-4 font-bold lg:text-xl text-lg'>
              <span>Checkout Price </span>
              <p>{PriceFormatter(getTotalPrice())}</p>
            </div>
            <Button
              variant="contained"
              className="w-full"
              sx={{
                borderRadius: 2,
                fontSize: {
                  sm: 18, // small screen
                  md: 22, // medium screen
                  lg: 30, // large screen
                },
              }}
            >
              {"Purchase"}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ChecklistSummary
