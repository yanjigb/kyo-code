import type { PropsWithChildren } from "react";

import { ToastProvider } from "./toast";
import { KeyboardLayerProvider } from "./keyboard-layer";
import { DialogProvider } from "./dialog";
import { ThemeProvider, useTheme } from "./theme";

export const Provider = (props: PropsWithChildren) => {
  const { children } = props

  return (
    <ThemeProvider>
      <KeyboardLayerProvider>
          <DialogProvider>
              <ToastProvider>
                {children}
              </ToastProvider>
           </DialogProvider>
       </KeyboardLayerProvider>
    </ThemeProvider>
  )
}
