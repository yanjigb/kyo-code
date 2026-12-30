import { Role, Mode } from "@kyo-code/database";

export interface CreateSessionDto {
  title: string;
  cwd?: string;
  initialMessage?: {
    role: keyof typeof Role;
    content: string;
    mode: keyof typeof Mode;
    model: string;
  };
}
