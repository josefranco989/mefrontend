import { Message as TMessage } from "@xmtp/xmtp-js";

export type Conversation = {
  id: string;
  last_sent: LastSent;
  unread: number;
  with: With;
};

export type ConversationStatus = {
  conversations: Conversation[];
  unread: number;
};

type LastSent = {
  from: string;
  message: string;
  timestamp: number;
  type: string;
};

type With = {
  address: string;
  name: string;
  image: string;
};

export interface IFormattedConversation {
  peerAddress: string;
  messages: TMessage[];
  latestMessage: TMessage;
  lastSentOn: Date;
  // eslint-disable-next-line
  sendMessage?: (message: string) => Promise<void>;
}

export interface IUserSearchResult {
  address: string;
}
