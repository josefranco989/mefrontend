import { useCallback, useReducer } from "react";
import { Message } from "@xmtp/xmtp-js";
import { MessageStoreEvent } from "contexts/Xmtp";

// eslint-disable-next-line
type MessageDeduper = (message: Message) => boolean;
type MessageStore = { [address: string]: Message[] };

export interface IMessageStore {
  // eslint-disable-next-line
  getMessages: (peerAddress: string) => Message[];
  dispatchMessages: React.Dispatch<MessageStoreEvent>;
}

const buildMessageDeduper = (state: Message[]): MessageDeduper => {
  const existingMessageKeys = state.map(msg => msg.id);

  return (msg: Message) => existingMessageKeys.indexOf(msg.id) === -1;
};

export const useMessageStore = (): IMessageStore => {
  const [messageStore, dispatchMessages] = useReducer(
    (state: MessageStore, { peerAddress, messages }: MessageStoreEvent) => {
      const existing = state[peerAddress] || [];
      const newMessages = messages.filter(buildMessageDeduper(existing));
      if (!newMessages.length) {
        return state;
      }
      // eslint-disable-next-line no-console
      // console.log('Dispatching new messages for peer address', peerAddress);

      return {
        ...state,
        [peerAddress]: existing.concat(newMessages),
      };
    },
    {},
  );

  const getMessages = useCallback(
    (peerAddress: string) => messageStore[peerAddress] || [],
    [messageStore],
  );

  return {
    getMessages,
    dispatchMessages,
  };
};
