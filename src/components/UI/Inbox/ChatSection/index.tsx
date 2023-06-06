import React, { useCallback, useEffect, useRef, useState } from "react";
import { useChats } from "contexts/Chat";
import { IFormattedConversation } from "contexts/Chat/types";
import { useConversation } from "hooks/useConversations";
import { useWallet } from "hooks/useWallet";
import { SelfIdProfile } from "utils/selfId";
import { MeToken } from "web3/types";
import * as Styled from "./styles";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";

interface ChatProps {
  conversation: IFormattedConversation;
  selfIdProfile?: SelfIdProfile;
  onHideConversation: () => void;
}

const Chat = ({ conversation, selfIdProfile, onHideConversation }: ChatProps) => {
  const { peerAddress } = conversation;
  const { sendMessage, messages, loading } = useConversation(peerAddress);
  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;
  const { address, provider, signer } = useWallet();

  const { updateChats } = useChats();

  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const [fundsModalStatus, setFundsModalStatus] = useState("");
  const [amount, setAmount] = useState("");
  const [tokenAddress, setTokenAddress] = useState("");
  const [balance, setBalance] = useState("0");
  const [description, setDescription] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [paymentTx, setPaymentTx] = useState("");
  const [tokenThreshold, setTokenThreshold] = useState("0");
  const [messageText, setMessageText] = useState("");
  const [peerGateToken, setPeerGateToken] = useState<string>("");
  const [daiEquivThreshold, setdaiEquivThreshold] = useState("");
  const [peerMetoken, setPeerMetoken] = useState<MeToken | null>();
  const [fetchingToken, setFetchingToken] = useState<boolean>(false);

  useEffect(() => {
    setMessageText("");
  }, [peerAddress]);

  useEffect(() => {
    if (!fetchingToken && !loading) scrollToBottom();
  }, [fetchingToken, loading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scroll({
      top: messagesEndRef.current.scrollHeight,
      behavior: "smooth",
    });
  };

  const isLoading = fetchingToken || loading;

  return (
    <Styled.ChatContainer>
      {isLoading ? (
        <>Loading...</>
      ) : (
        <Styled.InnerContainer>
          <ChatHeader
            peerAddress={conversation.peerAddress}
            displayName={selfIdProfile?.name}
            image={selfIdProfile?.image?.original?.src}
            metokenSymbol={peerMetoken?.symbol}
            onHideConversation={onHideConversation}
            setFundsModalStatus={setFundsModalStatus}
            // handleSendInvite={handleSendInvite}
          />
          <Styled.ChatSection>
            <MessageList messages={messages} messagesEndRef={messagesEndRef} />
            AA
          </Styled.ChatSection>

          <div style={{ background: "#F8FAFC", paddingBottom: "12px" }}></div>
        </Styled.InnerContainer>
      )}
    </Styled.ChatContainer>
  );
};

export default Chat;
