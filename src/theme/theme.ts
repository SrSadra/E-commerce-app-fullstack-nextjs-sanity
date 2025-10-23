import { createTheme, PaletteMode } from "@mui/material";
import { amber, deepOrange, green, grey, teal } from "@mui/material/colors";


const baseTheme = createTheme();

export const token = (mode: PaletteMode) => ({
    ...(mode === "light"
        ? {
            grey: {
                100: "#141414",
                200: "#292929",
                300: "#3d3d3d",
                400: "#525252",
                500: "#666666",
                600: "#858585",
                700: "#a3a3a3",
                800: "#c2c2c2",
                900: "#e0e0e0",
            },
            primary: {
                100: "#0f2922",
                200: "#1e5245",
                300: "#2e7c67",
                400: "#3da58a",
                500: "#4cceac",
                600: "#70d8bd",
                700: "#94e2cd",
                800: "#b7ebde",
                900: "#dbf5ee",
            },
            greenAccent: {
                100: "#0f2922",
                200: "#1e5245",
                300: "#2e7c67",
                400: "#3da58a",
                500: "#4cceac",
                600: "#70d8bd",
                700: "#94e2cd",
                800: "#b7ebde",
                900: "#dbf5ee",
            },
            redAccent: {
                100: "#2c100f",
                200: "#58201e",
                300: "#832f2c",
                400: "#af3f3b",
                500: "#db4f4a",
                600: "#e2726e",
                700: "#e99592",
                800: "#f1b9b7",
                900: "#f8dcdb",
            },
            blueAccent: {
                100: "#151632",
                200: "#2a2d64",
                300: "#3e4396",
                400: "#535ac8",
                500: "#6870fa",
                600: "#868dfb",
                700: "#a4a9fc",
                800: "#c3c6fd",
                900: "#e1e2fe",
            },
            whiteAccent: {
                100: "#ffffff", // pure white
                200: "#f5f5f5",
                300: "#ebebeb",
                400: "#e0e0e0",
                500: "#d6d6d6",
                600: "#cccccc",
                700: "#c2c2c2",
                800: "#b8b8b8",
                900: "#adadad",
            },

        }
        : {
            // Dark mode = reversed version of light
            grey: {
                100: "#e0e0e0",
                200: "#c2c2c2",
                300: "#a3a3a3",
                400: "#858585",
                500: "#666666",
                600: "#525252",
                700: "#3d3d3d",
                800: "#292929",
                900: "#141414",
            },
            primary: {
                100: "#dbf5ee",
                200: "#b7ebde",
                300: "#94e2cd",
                400: "#70d8bd",
                500: "#4cceac",
                600: "#3da58a",
                700: "#2e7c67",
                800: "#1e5245",
                900: "#0f2922",
            },
            greenAccent: {
                100: "#dbf5ee",
                200: "#b7ebde",
                300: "#94e2cd",
                400: "#70d8bd",
                500: "#4cceac",
                600: "#3da58a",
                700: "#2e7c67",
                800: "#1e5245",
                900: "#0f2922",
            },
            redAccent: {
                100: "#f8dcdb",
                200: "#f1b9b7",
                300: "#e99592",
                400: "#e2726e",
                500: "#db4f4a",
                600: "#af3f3b",
                700: "#832f2c",
                800: "#58201e",
                900: "#2c100f",
            },
            blueAccent: {
                100: "#e1e2fe",
                200: "#c3c6fd",
                300: "#a4a9fc",
                400: "#868dfb",
                500: "#6870fa",
                600: "#535ac8",
                700: "#3e4396",
                800: "#2a2d64",
                900: "#151632",
            },
            whiteAccent: {
                100: "#000000", // pure black
                200: "#141414",
                300: "#1f1f1f",
                400: "#2a2a2a",
                500: "#333333",
                600: "#4d4d4d",
                700: "#666666",
                800: "#808080",
                900: "#999999",
            },
        }),
});

export const getDesignToken = (mode: PaletteMode) => {
    const colors = token(mode);

    return {
        palette: {
            mode,
            ...(mode === "light" ? { // values for light mode
                // ensure primary is an object with `main` so it matches PaletteOptions
                primary: { main: colors.primary[400], secondary: colors.grey[100] },
                divider: colors.primary[200],
                text: {
                    primary: colors.whiteAccent[100],
                    secondary: colors.primary[400],
                    light: colors.grey[200]
                },
                button: {
                    primary: colors.primary[400]
                }
            } : { // values for dark mode
                // ensure primary is an object with `main` instead of a plain string
                    primary: { main: colors.primary[600], secondary: colors.grey[300] },
                    divider: colors.grey[100],
                text: {
                    primary: colors.grey[900],
                    secondary: colors.grey[900],
                    light: colors.grey[500]
                    },
                    button: {
                    
                }
                // moved/removed custom "button" key — put button styles under `components` if needed
            })
        },
        typography: {
            // ✅ Global responsive typography
            h3: {
                fontWeight: 600,
                fontSize: "0.7rem", // default (xs)
                [baseTheme.breakpoints.up("sm")]: {
                    fontSize: "1rem",
                },
                [baseTheme.breakpoints.up("md")]: {
                    fontSize: "3rem",
                },
                [baseTheme.breakpoints.up("lg")]: {
                    fontSize: "4.1rem",
                },
            }, h4: {
                fontWeight: 600,
                fontSize: "1rem", // xs screens
                [baseTheme.breakpoints.up("sm")]: {
                    fontSize: "1.25rem", // ≥600px
                },
                [baseTheme.breakpoints.up("md")]: {
                    fontSize: "1.5rem", // ≥900px
                },
                [baseTheme.breakpoints.up("lg")]: {
                    fontSize: "1.75rem", // ≥1200px
                },
                [baseTheme.breakpoints.up("xl")]: {
                    fontSize: "2rem", // ≥1536px
                },
            },
            h6: {
                fontWeight: 500,
                fontSize: "0.5rem", // xs screens
                [baseTheme.breakpoints.up("sm")]: {
                    fontSize: "0.65rem", // ≥600px
                },
                [baseTheme.breakpoints.up("md")]: {
                    fontSize: "0.8rem", // ≥900px
                },
                [baseTheme.breakpoints.up("lg")]: {
                    fontSize: "1rem", // ≥1200px
                },
                [baseTheme.breakpoints.up("xl")]: {
                    fontSize: "1.1rem", // ≥1536px
                },
            },

        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        textTransform: "none" as const,
                        fontWeight: 600,
                        fontSize : 18

                    },
                    containedPrimary: {
                        backgroundColor: mode === "light" ? teal[500] : teal[300],
                        color: mode === "light" ? "#fff" : grey[900],
                        "&:hover": {
                            backgroundColor: mode === "light" ? teal[700] : teal[400],
                        },
                    },
                    outlinedPrimary: {
                        borderColor: mode === "light" ? teal[500] : teal[300],
                        color: mode === "light" ? teal[700] : teal[300],
                        "&:hover": {
                            borderColor: mode === "light" ? teal[700] : teal[400],
                            backgroundColor: mode === "light" ? teal[50] : grey[800],
                        },
                    },
                }
            },
        }
    }
}