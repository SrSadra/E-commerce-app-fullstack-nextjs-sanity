"use client";

import { useUser } from '@clerk/nextjs';
import { Avatar, Icon } from '@mui/material';
import Image from 'next/image';
import React from 'react'
import EditIcon from '@mui/icons-material/Edit';
import { profileMenu } from '@/constants/profileMenu';

const ProfileMenu = () => {
    const {user } = useUser();

  return (
    <div>
          <div className='flex flex-col justify-center items-center'>
              <Avatar alt={`${user?.fullName}-img`} src={user?.imageUrl} />
              <div className='flex justify-between'>
                  <div>
                      <h3>{user?.fullName}</h3>
                      <p>{ "no phone number yet"}</p>
                  </div>
                  <EditIcon />
              </div>
          </div>
          <div className='flex flex-col'>
              {
                  profileMenu.map((item) => (
                      <div key={item.title}>
                          <div></div>
                           <Icon>{item.icon}</Icon>
                          <h4>{item.title}</h4>
                      </div>
                  ))
              }
          </div>
    </div>
  )
}

export default ProfileMenu
