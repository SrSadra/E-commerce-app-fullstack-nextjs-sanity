import { PaletteMode } from "@mui/material";
import { amber, deepOrange, green, grey } from "@mui/material/colors";

export const getDesignToken = (mode: PaletteMode) => ({
    palette: {
        mode,
        ...(mode === "light" ? { // values for light mode
            // ensure primary is an object with `main` so it matches PaletteOptions
            primary: { main: green[500] },
            divider: green[200],
            text: {
                primary: grey[900],
                secondary: grey[800]
            },
            button: {
                primary: green[200]
            }
        } : { // values for dark mode
            // ensure primary is an object with `main` instead of a plain string
            primary: { main: grey[900] },
            divider: grey[100],
            text: {
                primary: green[900],
                secondary: grey[900]
            }
            // moved/removed custom "button" key — put button styles under `components` if needed
        })
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: "none" as const,
                    fontWeight: 600,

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
        }
    }
})