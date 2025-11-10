import ProfileMenu from '@/components/ProfileMenu';
import React from 'react'

const layout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {

  return (
      <div className='flex gap-10'>
          <ProfileMenu />
      {children}
    </div>
  )
}

export default layout
