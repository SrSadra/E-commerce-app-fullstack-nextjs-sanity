"use client";

import { createTheme, PaletteMode } from "@mui/material";
import { useMemo, useState } from "react"
import { getDesignToken } from "./theme";

export const useColorTheme = () => {
    const [mode, setMode] = useState<PaletteMode>("light");

    const ToggleColorMode = () => {
        return setMode((prev) => prev === "light" ? "dark" : "light");
    }

    // const modifiedTheme = useMemo(() => {
    //     return createTheme({
    //         // ...theme,
    //         palette: {
    //             // ...theme.palette,
    //             mode
    //         }
    //     })
    // }, [mode])// everytime the mode changes we create a new theme

    const modifiedTheme = useMemo(() => createTheme(getDesignToken(mode)) , [mode])

    return {
        theme: modifiedTheme,
        ToggleColorMode,
        mode
    }

}