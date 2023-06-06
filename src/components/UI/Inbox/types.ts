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
