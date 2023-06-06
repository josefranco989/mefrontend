import { Conversation, Message, Stream } from "@xmtp/xmtp-js";
import { useCallback, useContext, useEffect, useState } from "react";
import { KeyValuePair } from "utils/types";

import { XmtpContext } from "../contexts/Xmtp";

type OnMessageCallback = () => void;

export interface IConversation {
  conversation: Conversation | null;
  loading: boolean;
  messages: Message[];
  sendMessage: (message: string) => Promise<void>;
  errors: KeyValuePair<string>;
}

export const useConversation = (
  peerAddress: string,
  onMessageCallback?: OnMessageCallback,
): IConversation => {
  const { client, getMessages, dispatchMessages } = useContext(XmtpContext);
  // FIXME: Chack types. Need to use any because conversation is not compatible
  const [conversation, setConversation] = useState<Conversation | any | null>(null);
  const [stream, setStream] = useState<Stream<Message>>();
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<KeyValuePair<string>>({});

  useEffect(() => {
    const getConvo = async () => {
      console.log("Inside getConvo", client);
      if (!client) return;
      try {
        const conv = await client.conversations.newConversation(peerAddress);
        console.log("CONV INSIDE TRY");
        setConversation(conv);
        setErrors({});
        // eslint-disable-next-line
      } catch (error: any) {
        setErrors({ invalidRecipient: error.message });
      }
    };
    getConvo();
  }, [client, peerAddress]);

  useEffect(() => {
    const closeStream = async () => {
      if (!stream) return;
      await stream.return();
    };
    closeStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peerAddress]);

  useEffect(() => {
    const listMessages = async () => {
      if (!conversation) return;
      // eslint-disable-next-line no-console
      // console.log(
      //   'Listing messages for peer address',
      //   conversation.peerAddress,
      // );
      setLoading(true);
      const msgs = await conversation.messages();
      if (dispatchMessages) {
        dispatchMessages({
          peerAddress: conversation.peerAddress,
          messages: msgs,
        });
      }

      if (onMessageCallback) {
        onMessageCallback();
      }
      setLoading(false);
    };
    listMessages();
  }, [conversation, dispatchMessages, onMessageCallback, setLoading]);

  useEffect(() => {
    const streamMessages = async () => {
      if (!conversation) return;
      const stream = await conversation.streamMessages();
      setStream(stream);
      for await (const msg of stream) {
        if (dispatchMessages) {
          dispatchMessages({
            peerAddress: conversation.peerAddress,
            messages: [msg],
          });
        }

        if (onMessageCallback) {
          onMessageCallback();
        }
      }
    };
    streamMessages();
  }, [conversation, peerAddress, dispatchMessages, onMessageCallback]);

  const handleSend = useCallback(
    async (message: string) => {
      if (!conversation) return;
      await conversation.send(message);
    },
    [conversation],
  );

  return {
    conversation,
    loading,
    messages: getMessages(peerAddress),
    sendMessage: handleSend,
    errors,
  };
};
