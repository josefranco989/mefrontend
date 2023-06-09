import React, { FC, useCallback, useEffect, useRef, useState } from "react";
import { useChats } from "contexts/Chat";
import { IFormattedConversation } from "contexts/Chat/types";
import { useConversation } from "hooks/useConversations";
import { useWallet } from "hooks/useWallet";
import { SelfIdProfile } from "utils/selfId";
import { MeToken } from "web3/types";
import * as Styled from "./styles";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import { Composer } from "./Composer";
import { SendFundsModal } from "components/SendFundsModal";
import { getTransactionUrl } from "web3/helpers";
import { toast } from "react-toastify";
import { useMetokenContract } from "hooks/contracts/useMetokenContract";
import { ADDRESS_ZERO } from "web3/constants";
import { completeTransaction, createSpendTransaction } from "api/transactions";
import { formatCurrency } from "utilities/helpers";
import { getMetoken } from "web3/metoken";
import { IMetokenDetails } from "utilities/types/metoken";
import { IOrbisProfile } from "utilities/types";

interface ChatProps {
  conversation: IFormattedConversation;
  selfIdProfile?: IOrbisProfile;
  onHideConversation: () => void;
}

const CHAIN_ID = process.env.NODE_PUBLIC_CHAIN_ID || "5";

const Chat: FC<ChatProps> = ({ conversation, selfIdProfile, onHideConversation }) => {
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
  const [peerMetoken, setPeerMetoken] = useState<IMetokenDetails | null>();
  const [fetchingToken, setFetchingToken] = useState<boolean>(false);

  const { transfer } = useMetokenContract(peerMetoken?.address.toLowerCase() || ADDRESS_ZERO);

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

  const handleSendMessage = async () => {
    if (messageText.trim() !== "") {
      await sendMessage(messageText);
      setMessageText("");
      updateChats(peerAddress);
      scrollToBottom();
    }
  };

  const handleSendInvite = () => {
    const inviteMessage =
      "Hey! You should create a meToken. I’d love to invest in you! https://meTokens.com/create-token";
    setMessageText(messageText + inviteMessage);
  };

  const onSendMeToken = async () => {
    if (!(address && chainId && provider && peerMetoken && conversation)) return;
    try {
      setModalMessage("Sending tokens");
      const tx = await transfer(conversation.peerAddress, amount, peerMetoken.symbol);
      if (!tx) {
        toast.error("Error sending meToken");
        return;
      }
      setPaymentTx(getTransactionUrl(Number(CHAIN_ID), tx.hash));

      const transaction = await createSpendTransaction({
        from: address,
        to: peerMetoken.ownerAddress.toLowerCase(),
        hash: tx.hash,
      });
      if (!transaction) {
        // eslint-disable-next-line no-console
        console.error("Failed to email meToken owner");
      }

      const { status } = await tx.wait();

      if (transaction) {
        const success = await completeTransaction({ hash: tx.hash });
        if (!success) {
          // eslint-disable-next-line no-console
          console.error("Failed to email meToken owner");
        }
      }

      await sendMessage(description);

      if (status === 1) {
        setPaymentTx("");
        setFundsModalStatus("Success");
        toast.success("meToken successfully sent");
        // refresh();
      } else {
        setPaymentTx("");
        toast.error("Error sending meToken");
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      setFundsModalStatus("");
      setPaymentTx("");
      toast.error("Error sending meToken");
    } finally {
      setModalMessage("");
      setPaymentTx("");
    }
  };

  useEffect(() => {
    (async () => {
      if (!(address && provider && peerAddress)) return;
      setFetchingToken(true);
      try {
        const token = await getMetoken(peerAddress, address);
        if (!token) {
          setFetchingToken(false);
          setPeerMetoken(null);
          setBalance("");
          setPeerGateToken("");
          setTokenThreshold("");
          setdaiEquivThreshold("");
          return;
        }
        setPeerMetoken(token);
        setBalance(
          formatCurrency(token.balance ? token.balance.toString() : "0", token.symbol || ""),
        );
        setTokenAddress(token.address || "");
        // const thresholdRes = await getTokenThreshold(peerAddress);
        // const { message_token_threshold, gate_token } = await thresholdRes.json();
        // if (message_token_threshold) {
        //   let thresh = message_token_threshold as string;
        //   if (thresh.includes(".")) {
        //     const integers = thresh.split(".")[0];
        //     const decimals = thresh.split(".")[1];
        //     const trimmedDecimals = decimals.length > 2 ? decimals.substring(0, 2) : decimals;
        //     thresh = integers + "." + trimmedDecimals;
        //   }
        //   setPeerGateToken(gate_token);
        //   setTokenThreshold(thresh);
        //   if (gate_token === "DAI") {
        //     const equivThresh = await getMetokenEquivalentOfDAI(
        //       provider,
        //       token.address || "",
        //       token.symbol || "",
        //       message_token_threshold,
        //     );
        //     setdaiEquivThreshold(equivThresh || "");
        //   }
        // } else setTokenThreshold("");
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      } finally {
        setFetchingToken(false);
      }
    })();
  }, [address, provider, peerAddress]);

  const isLoading = fetchingToken || loading;

  const peerHasToken = !!peerMetoken;
  const hasEnoughBalance =
    peerGateToken === "DAI"
      ? Number(daiEquivThreshold) === 0 || Number(balance) > Number(daiEquivThreshold)
      : Number(tokenThreshold) === 0 || Number(balance) > Number(tokenThreshold);

  return (
    <Styled.ChatContainer>
      {isLoading ? (
        <>Loading...</>
      ) : (
        <Styled.InnerContainer>
          <ChatHeader
            peerAddress={conversation.peerAddress}
            displayName={selfIdProfile?.username}
            image={selfIdProfile?.pfp}
            metokenSymbol={peerMetoken?.symbol}
            onHideConversation={onHideConversation}
            setFundsModalStatus={setFundsModalStatus}
            handleSendInvite={handleSendInvite}
          />
          <Styled.ChatSection>
            <MessageList messages={messages} messagesEndRef={messagesEndRef} />
          </Styled.ChatSection>

          <div style={{ background: "#F8FAFC", paddingBottom: "12px" }}>
            <Composer
              peerHasToken={peerHasToken}
              hasEnoughBalance={hasEnoughBalance}
              messageText={messageText}
              setMessageText={setMessageText}
              handleSendMessage={handleSendMessage}
            />
          </div>
        </Styled.InnerContainer>
      )}
      {peerMetoken && (
        <SendFundsModal
          amount={amount}
          balance={balance}
          balanceLocked={peerMetoken.balanceLocked}
          hubId={peerMetoken.hubId}
          description={description}
          onClose={() => setFundsModalStatus("")}
          onFinish={onSendMeToken}
          open={!!fundsModalStatus}
          ownerAddress={peerAddress}
          ownerImage={selfIdProfile?.pfp}
          ownerName={selfIdProfile?.username}
          pooled={peerMetoken.balancePooled}
          sending={!!paymentTx}
          setAmount={setAmount}
          setDescription={setDescription}
          success={fundsModalStatus === "Success"}
          supply={peerMetoken.supply}
          tokenAddress={tokenAddress}
          tokenSymbol={peerMetoken.symbol || ""}
        />
      )}
    </Styled.ChatContainer>
  );
};

export default Chat;
