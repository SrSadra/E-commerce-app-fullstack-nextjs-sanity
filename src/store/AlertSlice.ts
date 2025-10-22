import { StateCreator } from "zustand";


export interface AlertState {
    alertMessage: string | null;
    alertSeverity: "success" | "error" | "info" | "warning";
    showAlert: (message: string, severity?: AlertState["alertSeverity"]) => void;
    clearAlert: () => void;
}

export const useAlertSlice: StateCreator<AlertState> = (set) => ({
    alertMessage: null,
    alertSeverity: 'success',
    showAlert: (message, severty = 'success') => set({ alertMessage: message, alertSeverity: severty }),
    clearAlert: () => set({ alertMessage: null })
})