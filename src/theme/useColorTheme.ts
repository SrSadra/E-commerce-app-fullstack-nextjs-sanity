"use client";

import { createTheme, PaletteMode, responsiveFontSizes } from "@mui/material";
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

    const modifiedTheme = useMemo(() => {
        // Cast to any to avoid strict ThemeOptions mismatch from custom getDesignToken shape,
        // then apply responsive fonts to the created theme.
        const theme = createTheme(getDesignToken(mode) as any);
        return responsiveFontSizes(theme);
    }, [mode]);

    return {
        theme: modifiedTheme,
        ToggleColorMode,
        mode
    }

}