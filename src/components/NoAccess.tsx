"use client";

import { useThemeContext } from '@/theme/ThemeContextProvider';
import { SignInButton, SignUpButton } from '@clerk/nextjs';
import { Button } from '@mui/material';
import Image from 'next/image';
import React from 'react'

const NoAccess = () => {
    const { theme } = useThemeContext();

    return (
        <div className='flex justify-center min-h-[500px] lg:min-h-[700px] items-center'>
            <div className='flex flex-col items-center justify-center max-w-xl md:p-10 p-5 bg-neutral-500 rounded-2xl gap-5 mx-5'>
                <div>
                    <Image src={""} alt='shop-logo' />
                    <h2 className='lg:text-5xl text-3xl font-semibold text-center'>Welcome Back</h2>
                </div>
                <p className='lg:text-2xl text-xl text-center'>We Missed you From last time we seen eachother!</p>
                <SignInButton mode='modal'>
                    <Button variant="contained" sx={{fontSize: 20}}>Sign In</Button>
                </SignInButton>
                <div className='flex flex-col justify-center gap-3 w-full'>
                    <h2 className="flex items-center text-gray-700">
                        <div className="flex-1 border-t border-gray-400"></div>
                        <span className="px-3 text-center whitespace-nowrap text-sm lg:text-lg">Dont Have An Account?</span>
                        <div className="flex-1 border-t border-gray-400"></div>
                    </h2>
                    <SignUpButton>
                        <Button variant="contained" sx={{ fontSize: 18, width: "150px", mx: "auto" }}>Sign Up</Button>
                    </SignUpButton>
                </div>

            </div>
        </div>
    )
}

export default NoAccess
