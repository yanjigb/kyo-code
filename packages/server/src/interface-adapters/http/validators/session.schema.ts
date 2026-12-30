import { zValidator } from "@hono/zod-validator";
import { Role, Mode } from "@kyo-code/database/enums";
import { findSupportedChatModel } from "@kyo-code/shared";
import z from "zod";

export const CreateSession = z.object({
  title: z.string(),
  cwd: z.string().optional(),
  initialMessage: z.object({
    role: z.enum(Role),
    content: z.string(),
    mode: z.enum(Mode),
    model: z.string().refine((id) => !!findSupportedChatModel(id), "Unsupported model"),
  }).optional(),
});

export const createSessionValidator = zValidator("json", CreateSession, (result, c) => {
  if (!result.success) {
    return c.json({ error: "Invalid request body" }, 400);
  }
});
