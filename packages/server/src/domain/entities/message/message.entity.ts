import type { Base } from "../base";

export interface MockMessage extends Base {
  role: string;
  content: string;
  mode: string;
  model: string;
  status: string;
  parts: null;
  duration: null;
  sessionId: string
}