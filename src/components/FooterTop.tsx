'use client';

import { token } from '@/theme/theme';
import { useThemeContext } from '@/theme/ThemeContextProvider';
import { useTheme } from '@mui/material';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import React from 'react'

interface ContactItemData {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
}

const data: ContactItemData[] = [
    {
        title: "Visit Us",
        subtitle: "New Orlean, USA",
        icon: (
            <MapPin className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
        ),
    },
    {
        title: "Call Us",
        subtitle: "+12 958 648 597",
        icon: (
            <Phone className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
        ),
    },
    {
        title: "Working Hours",
        subtitle: "Mon - Sat: 10:00 AM - 7:00 PM",
        icon: (
            <Clock className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
        ),
    },
    {
        title: "Email Us",
        subtitle: "Shopcart@gmail.com",
        icon: (
            <Mail className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
        ),
    },
];

const FooterTop = () => {
    const theme = useTheme();
    const colors = token(theme.palette.mode);
    const {theme: themeTmp} = useThemeContext()

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 border-t-2 border-b-2 `} style={{borderTopColor: colors.primary[600] , borderBottomColor: colors.primary[600]}}>
          {data.map((item, ind) => (
              <div key={ind} className='flex flex-row justify-center items-center gap-2 p-4'>
                  {item.icon}
                  <div style={{color: theme.palette.primary.secondary}}>
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                  </div>
          </div>
      ))}
    </div>
  )
}

export default FooterTop
