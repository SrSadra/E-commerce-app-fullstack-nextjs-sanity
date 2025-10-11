import { cn } from '@/lib/utils'
import React, { HtmlHTMLAttributes } from 'react'

const Container = (props: HtmlHTMLAttributes<HTMLDivElement>) => {
    const {className , children } = props;
  return (
    <div className={cn(" mx-auto px-4" , className)}> {/*cn is like important flag in css that everything inside it will be overriden other properties */}
      {children}
    </div>
  )
}

export default Container
