import { Hono } from "hono";
import { InMemorySessionRepository } from "./infrastructure/persistence/in-memory-session.repository";
import { GetSession } from "./application/use-cases/get-session";
import { CreateSessionUseCase } from "./application/use-cases/create-session";
import { SessionController } from "./interface-adapters/http/controllers/session.controller";
import { createSessionValidator } from "./interface-adapters/http/validators/session.schema";

import { ListSessions } from "./application/use-cases/list-sessions";

const repo = new InMemorySessionRepository();
const sessionController = new SessionController(
  new GetSession(repo),
  new CreateSessionUseCase(repo),
  new ListSessions(repo),
);

const app = new Hono();
app.notFound((c) => c.json({ error: "Not Found" }, 404));
app.onError((err, c) => c.json({ error: err.message }, 500));
const routes = app.route(
  "/sessions",
  new Hono()
    .get("/", (c) => sessionController.listHandler(c))
    .post("/", createSessionValidator, (c) => sessionController.createHandler(c))
    .get("/:id", (c) => sessionController.getHandler(c)),
);

export type AppType = typeof routes;
export default {
  port: 3000,
  fetch: app.fetch,
  idleTimeout: 255,
};
