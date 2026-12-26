import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { Header } from "./components/header";
import { InputBar } from "./components/input-bar";
import { Provider } from "./providers/provider";
import { useTheme } from "./providers/theme";

const ThemeRoot = () => {
  const { colors } = useTheme()

  return (
    <box
      alignItems="center"
      justifyContent="center"
      flexGrow={1}
      gap={2}
      backgroundColor={colors.background}
    >
      <Header />

      <box width="100%" maxWidth={78} paddingX={2}>
        <InputBar
          onSubmit={() => {}}
        />
      </box>
    </box>
  )
}

function App() {
  return (
    <Provider>
      <ThemeRoot />
    </Provider>
  );
}

const renderer = await createCliRenderer({
  targetFps: 60,
  exitOnCtrlC: false
});
createRoot(renderer).render(<App />);
