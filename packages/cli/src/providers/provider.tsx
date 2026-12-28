import { ToastProvider } from "./toast";
import { KeyboardLayerProvider } from "./keyboard-layer";
import { DialogProvider } from "./dialog";
import { ThemeProvider } from "./theme";
import { ThemeRoot } from "./theme/theme-root";
import { Outlet } from "react-router";

export const Provider = () => {
  return (
    <ThemeProvider>
      <KeyboardLayerProvider>
          <DialogProvider>
              <ToastProvider>
                <ThemeRoot>
                  <Outlet />
                </ThemeRoot>
              </ToastProvider>
           </DialogProvider>
       </KeyboardLayerProvider>
    </ThemeProvider>
  )
}
