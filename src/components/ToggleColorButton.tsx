"use client";

import { useThemeContext } from '@/theme/ThemeContextProvider'
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { Box, IconButton } from '@mui/material'
import React from 'react'

const ToggleColorButton = () => {
    const { mode, ToggleColorMode } = useThemeContext();

    return (
        <Box>
            <IconButton onClick={ToggleColorMode}>
                {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
        </Box>
    )
}

export default ToggleColorButton
