import z from "zod";
import type { Context } from "hono";
import type { GetSession } from "../../../application/use-cases/get-session";
import type { CreateSessionUseCase } from "../../../application/use-cases/create-session";
import type { ListSessions } from "../../../application/use-cases/list-sessions";
import { CreateSession } from "../validators/session.schema";
import { SessionNotFoundError } from "../../../domain/errors/session-not-found";

export class SessionController {
  constructor(
    private get: GetSession,
    private create: CreateSessionUseCase,
    private list: ListSessions,
  ) {}

  listHandler = async (c: Context) => {
    const sessions = await this.list.execute();
    return c.json(sessions);
  };

  getHandler = async (c: Context) => {
    const id = c.req.param("id") ?? "";
    try {
      const session = await this.get.execute(id);
      return c.json(session);
    } catch (e) {
      if (e instanceof SessionNotFoundError) {
        return c.json({ error: e.message }, 404);
      }
      throw e;
    }
  };

  createHandler = async (c: Context) => {
    const body = (await c.req.json()) as z.infer<typeof CreateSession>;
    const session = await this.create.execute(body);

    if (!session) {
      return c.json({
          error: "Session not found"
        }, 404
      )
    }
    
    return c.json(session, 201);
  };
}
