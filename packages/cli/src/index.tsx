import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { MemoryRouter, Routes, Route, Navigate } from "react-router"
import { Provider } from "./providers/provider";
import { Home } from "./screens/home";
import { NewSession } from "./screens/new-session";
import { Session } from "./screens/session";

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Provider />}>
          <Route index element={<Home />} />
          <Route path="/sessions/new" element={<NewSession />} />
          <Route path="/sessions/:id" element={<Session />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

const renderer = await createCliRenderer({
  targetFps: 60,
  exitOnCtrlC: false
});
createRoot(renderer).render(<App />);
