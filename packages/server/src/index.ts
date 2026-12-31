import { Hono } from "hono";

import { InMemorySessionRepository } from "./infrastructure/persistence/in-memory-session.repository";
import { GetSession } from "./application/use-cases/get-session";
import { CreateSessionUseCase } from "./application/use-cases/create-session";
import { SessionController } from "./interface-adapters/http/controllers/session.controller";
import { createSessionValidator } from "./interface-adapters/http/validators/session.schema";

import { ListSessions } from "./application/use-cases/list-sessions";
import { SentryAdapter } from "./infrastructure/sentry";
import { SentryController } from "./interface-adapters/http/controllers/sentry.controller";
import { HTTPException } from "hono/http-exception";

const sentryAdapter = new SentryAdapter();
const sentryController = new SentryController(sentryAdapter);

const repo = new InMemorySessionRepository();
const sessionController = new SessionController(
  new GetSession(repo, sentryAdapter),
  new CreateSessionUseCase(repo, sentryAdapter),
  new ListSessions(repo, sentryAdapter),
);

const app = new Hono();

sentryAdapter.initialize(app);

app.notFound((c) => c.json({ error: "Not Found" }, 404));
app.onError((err, c) => {
  if (err instanceof HTTPException) {
    sentryAdapter.logWarning("Handled HTTP Error", {
      status: err.status,
      message: err.message || "Request failed",
      path: c.req.path,
      method: c.req.method,
    });
  }

  sentryAdapter.logError(
    "Unhandled server error", {
      path: c.req.path,
      method: c.req.path,
      message: err instanceof Error ? err.message : "Unknown error"
    }
  )

  return c.json({ error: "Internal server error" }, 500)
});
app.get("/debug-sentry", (c) => sentryController.debugSentryHandler(c));

const routes = app.route(
  "/sessions",
  new Hono()
    .get("/", (c) => sessionController.listHandler(c))
    .post("/", createSessionValidator(sentryAdapter), (c) => sessionController.createHandler(c))
    .get("/:id", (c) => sessionController.getHandler(c)),
);

export type AppType = typeof routes;
export default {
  port: 3000,
  fetch: app.fetch,
  idleTimeout: 255,
};
