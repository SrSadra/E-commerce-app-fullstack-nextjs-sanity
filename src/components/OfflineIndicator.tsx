"use client";

import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import { green, red } from '@mui/material/colors';

const OfflineIndicator = () => {
    const [isOffline, setIsOffline] = useState(false);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        function handleOnline() {
            setIsOffline(false);
            setShowBanner(true);

            const timeout = setTimeout(() => {
                setShowBanner(false);
            }, 3000);

            return () => clearTimeout(timeout);
        }

        function handleOffline() {
            setIsOffline(true);
            setShowBanner(true);
        }

        setIsOffline(!navigator.onLine);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);


        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        }
    }, [])


    return (
        <AnimatePresence>
            {showBanner && <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }} transition={{ ease: "easeInOut", duration: 4 }} className='w-full fixed bottom-0 left-0 right-0 z-50'>
                <motion.div key={isOffline ? "offline" : "online"}
                    initial={{ backgroundColor: isOffline ? red[500] : green[500] }}
                    animate={{
                        backgroundColor: isOffline ? red[500] : green[500],
                    }}
                    transition={{ duration: 0.7 }}>
                    <p className='text-center'>You Are {isOffline ? "Offline, Check your internet connection" : "Online, Enjoy!"}</p>
                </motion.div>
            </motion.div>}
        </AnimatePresence>
    )
}

export default OfflineIndicator
