import { Message as TMessage } from "@xmtp/xmtp-js";

export interface IFormattedConversation {
  peerAddress: string;
  messages: TMessage[];
  latestMessage: TMessage;
  lastSentOn: Date;
  sendMessage?: (message: string) => Promise<void>;
}
