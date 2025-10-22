import { createTheme, PaletteMode } from "@mui/material";
import { amber, deepOrange, green, grey } from "@mui/material/colors";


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
        }
        : {
            grey: {
                // change color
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
                100: "#cce5f5",
                200: "#99cbeb",
                300: "#66b2e0",
                400: "#3398d6",
                500: "#007ecc",
                600: "#0065a3",
                700: "#004c7a",
                800: "#003252",
                900: "#001929",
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
        }),
});

export const getDesignToken = (mode: PaletteMode) => {
    const colors = token(mode);

    return {
        palette: {
            mode,
            ...(mode === "light" ? { // values for light mode
                // ensure primary is an object with `main` so it matches PaletteOptions
                primary: { main: colors.primary[400], secondary: colors.primary[900] },
                divider: colors.greenAccent[200],
                text: {
                    main: colors.grey[100],
                    secondary: colors.primary[400],
                    light: colors.grey[500]
                },
                button: {
                    primary: colors.primary[400]
                }
            } : { // values for dark mode
                // ensure primary is an object with `main` instead of a plain string
                    primary: { main: colors.grey[900] },
                    divider: colors.grey[100],
                text: {
                    primary: colors.grey[900],
                    secondary: colors.grey[900],
                    light: colors.grey[500]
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
                        backgroundColor: mode === "light" ? green[500] : green[300],
                        color: mode === "light" ? "#fff" : grey[900],
                        "&:hover": {
                            backgroundColor: mode === "light" ? green[700] : green[400],
                        },
                    },
                    outlinedPrimary: {
                        borderColor: mode === "light" ? green[500] : green[300],
                        color: mode === "light" ? green[700] : green[300],
                        "&:hover": {
                            borderColor: mode === "light" ? green[700] : green[400],
                            backgroundColor: mode === "light" ? green[50] : grey[800],
                        },
                    },
                }
            },
        }
    }
}