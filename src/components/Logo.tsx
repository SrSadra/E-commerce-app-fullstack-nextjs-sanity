import { cn } from '@/lib/utils';
import Image from 'next/image'
import Link from 'next/link'
import React, { HtmlHTMLAttributes } from 'react'

const Logo = (props: HtmlHTMLAttributes<HTMLImageElement>) => {
    const {className } = props;
  return (
    <Link href={"/"} >
      <Image src={""} alt='logo-pic' className={cn("max-w-xl mx-auto px-4" , className)}/>
    </Link>
  )
}

export default Logo
