"use client";

import { getQueryClient } from '@/lib/queryClient';
// import { ThemeContextProvider } from '@/theme/ThemeContextProvider';
import { QueryClientProvider } from '@tanstack/react-query'
import React, { useEffect } from 'react'

const Providers = ({ children }: Readonly<{
    children: React.ReactNode;
}>) => {

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        })
        .then((registration) => {
          console.log(
            "Service Worker registered with scope:",
            registration.scope
          );
        })
        .catch((error) => {
          console.error("Service Worker registration failed:", error);
        });
    }
  }, [])

    const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
        {children}
    </QueryClientProvider>
  )
}

export default Providers
