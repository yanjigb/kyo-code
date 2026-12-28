import type { PropsWithChildren } from "react";
import { useTheme } from ".";

export const ThemeRoot = (props: PropsWithChildren) => {
  const { children } = props
  const { colors } = useTheme()

  return (
    <box
      width="100%"
      height="100%"
      flexGrow={1}
      backgroundColor={colors.background}
    >
      {children}
    </box>
  )
}
