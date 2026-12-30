
import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";

import type { PropsWithChildren } from "react";

import { useTerminalDimensions } from "@opentui/react";
import {
  type ToastOptions,
  type ToastVariant,
  DEFAULT_DURATION,
} from "./types";
import { SplitBorder } from "../../components/border";
import { useTheme } from "../theme";

export interface ToastContextValue {
  show: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = (): ToastContextValue => {
  const value = useContext(ToastContext);

  if (!value) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return value;
};

export const ToastProvider = ({ children }: PropsWithChildren) => {
  const [currentToast, setCurrentToast] = useState<ToastOptions | null>(null);
  const timeoutHandleRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCurrentTimeout = useCallback(() => {
    if (timeoutHandleRef.current !== null) {
      clearTimeout(timeoutHandleRef.current);
      timeoutHandleRef.current = null;
    }
  }, []);

  const show = useCallback(
    (options: ToastOptions) => {
      clearCurrentTimeout();

      const duration = options.duration ?? DEFAULT_DURATION;

      setCurrentToast({
        ...options,
        variant: options.variant ?? "info",
        duration,
      });

      timeoutHandleRef.current = setTimeout(() => {
        setCurrentToast(null);
        timeoutHandleRef.current = null;
      }, duration);
    },
    [clearCurrentTimeout]
  );

  useEffect(() => {
    return () => {
      clearCurrentTimeout();
    };
  }, [clearCurrentTimeout]);

  const value: ToastContextValue = useMemo(
    () => ({ show }),
    [show]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast currentToast={currentToast} />
    </ToastContext.Provider>
  );
};

interface Props {
  currentToast: ToastOptions | null;
}

const Toast = ({ currentToast }: Props) => {
  const { width } = useTerminalDimensions();
  const { colors } = useTheme();

  if (!currentToast) {
    return null;
  }

  const variantColors: Record<ToastVariant, string> = {
    success: colors.success,
    error: colors.error,
    info: colors.info,
  };

  const borderColor =
    variantColors[currentToast.variant ?? "info"];

  return (
    <box
      position="absolute"
      justifyContent="center"
      alignItems="flex-start"
      top={2}
      right={2}
      width={Math.max(1, Math.min(60, width - 6))}
      paddingLeft={2}
      paddingRight={2}
      paddingTop={1}
      paddingBottom={1}
      backgroundColor={colors.surface}
      borderColor={borderColor}
      border={["left", "right"]}
      zIndex={999}
      customBorderChars={SplitBorder}
    >
      <box
        flexDirection="column"
        gap={1}
        width="100%"
      >
        <text fg="#e1e1e1" wrapMode="word" width="100%">
          {currentToast.message}
        </text>
      </box>
    </box>
  );
};
