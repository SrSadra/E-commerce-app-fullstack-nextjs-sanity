"use client";

import { createTheme, CssBaseline, PaletteMode, Theme, ThemeProvider } from "@mui/material";
import { createContext, FC, PropsWithChildren, useContext, useEffect } from "react";
import { useColorTheme } from "./useColorTheme";


type ThemeProviderType = {
    mode: PaletteMode;
    ToggleColorMode: () => void;
    theme : Theme
}

export const ThemeContext = createContext<ThemeProviderType>({ // this prevent us from having undefined as param
    mode: "light",
    ToggleColorMode: () => {},
    theme: createTheme()
})

export const ThemeContextProvider: FC<PropsWithChildren> = ({ children }) => {


    const value = useColorTheme();
    return (<ThemeContext.Provider value={value}>
        <ThemeProvider theme={value.theme}>
            <CssBaseline />  {/*in order tto change background color */}
            {children}
            </ThemeProvider>
    </ThemeContext.Provider>)
}

export const useThemeContext = () => {
    return useContext(ThemeContext); // to get theme troughout entire app
}