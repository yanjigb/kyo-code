import type { Base } from "../base";
import type { MockMessage } from "../message/message.entity";

export interface Session extends Base {
  title: string;
  cwd: string;
  messageList: MockMessage[]
}
