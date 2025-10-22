"use client";

import { useBoundStore } from '@/store/Store'
import { Alert, Snackbar } from '@mui/material';
import { SyntheticEvent } from 'react'

const GlobalAlert = () => {
    const { alertMessage, alertSeverity, clearAlert } = useBoundStore();
    
    const handleClose = (
        event?: SyntheticEvent | Event,
        reason?: string
    ) => {
        if (reason === "clickaway") return;
        clearAlert();
    };

  return (
    <Snackbar onClose={handleClose} autoHideDuration={4000} open={!!alertMessage} anchorOrigin={{vertical: "bottom", horizontal: "right"}}>
          <Alert severity={alertSeverity}
              variant="filled"
              sx={{ width: "100%" }}
              onClose={handleClose}
          >
              {alertMessage}
          </Alert>
    </Snackbar>
  )
}

export default GlobalAlert
