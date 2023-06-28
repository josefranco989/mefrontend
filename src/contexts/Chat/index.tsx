import { IFormattedConversation } from "./types";
import { createContext, FC, ReactNode, useCallback, useContext, useEffect, useState } from "react";

import { XmtpContext } from "contexts/Xmtp";

export type ChatContextType = {
  chats: IFormattedConversation[];
  // eslint-disable-next-line
  updateChats: (peerAddress: string) => void;
  loadingChats: boolean;
};

export const ChatContext = createContext<ChatContextType>({
  chats: [],
  // eslint-disable-next-line
  updateChats: (peerAddress: string) => {
    return;
  },
  loadingChats: false,
});

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: FC<ChatProviderProps> = ({ children }) => {
  const { conversations } = useContext(XmtpContext);

  const [chats, setChats] = useState<IFormattedConversation[]>([]);
  const [loadingChats, setLoadingChats] = useState<boolean>(false);

  const updateChats = useCallback(
    async (_peerAddress: string) => {
      const _chats: any[] = await Promise.all(
        chats.map(async conv => {
          if (conv.peerAddress !== _peerAddress) return conv;
          const conversation = conversations.find(c => c.peerAddress === _peerAddress);
          if (!conversation) return conv;
          const messages = await conversation.messages();
          const latestMessage = messages[messages.length - 1];
          const handleSend = async (message: string) => {
            await conversation.send(message);
          };
          return {
            peerAddress: conv.peerAddress,
            messages,
            latestMessage,
            lastSentOn: latestMessage?.sent || new Date(1970, 1, 1),
            sendMessage: handleSend,
          };
        }),
      );
      const sortedConversations: IFormattedConversation[] = _chats.sort(
        (conversationA, conversationB) =>
          Number(conversationB.lastSentOn) - Number(conversationA.lastSentOn),
      );
      setChats(sortedConversations);
      //eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [chats, conversations],
  );

  useEffect(() => {
    if (!conversations) return;
    setLoadingChats(true);
    const init = async () => {
      try {
        const _chats: any[] = await Promise.all(
          conversations.map(async conv => {
            const messages = await conv.messages();
            const latestMessage = messages[messages.length - 1];
            const handleSend = async (message: string) => {
              await conv.send(message);
            };
            return {
              peerAddress: conv.peerAddress,
              messages,
              latestMessage,
              lastSentOn: latestMessage?.sent || new Date(1970, 1, 1),
              sendMessage: handleSend,
            };
          }),
        );
        const sortedConversations: IFormattedConversation[] = _chats.sort(
          (conversationA, conversationB) =>
            Number(conversationB.lastSentOn) - Number(conversationA.lastSentOn),
        );
        setChats(sortedConversations);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      } finally {
        setLoadingChats(true);
      }
    };
    init();
  }, [conversations]);

  const [providerState, setProviderState] = useState<ChatContextType>({
    chats,
    updateChats,
    loadingChats,
  });

  useEffect(() => {
    setProviderState({
      chats,
      updateChats,
      loadingChats,
    });
  }, [chats, updateChats, loadingChats]);

  return <ChatContext.Provider value={{ ...providerState }}>{children}</ChatContext.Provider>;
};

export const useChats = (): ChatContextType => useContext(ChatContext);
