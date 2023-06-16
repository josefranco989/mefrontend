import { getMessageSettings } from "api/users";
import { Modal } from "components/Modal";
import { ethers } from "ethers";
import { useConversation } from "hooks/useConversations";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatCurrency } from "utilities/helpers";
import { getMetokenEquivalentOfDAI } from "utilities/helpers";
import { getMetoken } from "web3/metoken";
import { IconButton, Typography } from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import { ErrorBanner, InEligiblibityBanner } from "../../Banners";
import { IOrbisProfile } from "utilities/types";
import { useXmtp } from "contexts/Xmtp";
import { useWallet } from "hooks/useWallet";
import { IMetokenDetails } from "utilities/types/metoken";
import MessageList from "../MessageList";
import { Composer } from "../Composer";
import * as Styled from "./styles";
import { ChatSkeleton } from "../ChatSkeleton";

interface IProfileChatModal {
  onClose: () => void;
  peerAddress: string;
  peerProfile: IOrbisProfile;
  open: boolean;
}

export const ProfileChatModal = ({
  onClose,
  peerAddress,
  peerProfile,
  open,
}: IProfileChatModal): JSX.Element => {
  const [connecting, setConnecting] = useState(false);

  const [peerGateToken, setPeerGateToken] = useState<string>("");
  const [peerMetoken, setPeerMetoken] = useState<IMetokenDetails | null>();
  const [fetchingToken, setFetchingToken] = useState<boolean>(true);
  const [balance, setBalance] = useState("0");
  const [tokenThreshold, setTokenThreshold] = useState("");
  const [daiEquivThreshold, setdaiEquivThreshold] = useState("");
  const [messageText, setMessageText] = useState("");

  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const checkSumAddress = useMemo(() => {
    const isValid = ethers.utils.isAddress(peerAddress);
    if (!isValid) return "";
    else return ethers.utils.getAddress(peerAddress);
  }, [peerAddress]);

  const { connected, connectXmtp, initXmtp } = useXmtp();
  const { provider, address, signer } = useWallet();
  const { messages, sendMessage, loading, errors } = useConversation(checkSumAddress);

  useEffect(() => {
    if (messages.length > 0) scrollToBottom();
  }, [messages, loading, connecting, fetchingToken]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scroll({
      top: messagesEndRef.current.scrollHeight,
      behavior: "smooth",
    });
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
        const { gateToken, messageThreshold } = await getMessageSettings(peerAddress);
        if (messageThreshold) {
          let thresh = messageThreshold.toString();
          if (thresh.includes(".")) {
            const integers = thresh.split(".")[0];
            const decimals = thresh.split(".")[1];
            const trimmedDecimals = decimals.length > 2 ? decimals.substring(0, 2) : decimals;
            thresh = integers + "." + trimmedDecimals;
          }
          setPeerGateToken(gateToken);
          setTokenThreshold(thresh);
          if (gateToken === "DAI") {
            const equivThresh = await getMetokenEquivalentOfDAI(
              token.address || "",
              token.symbol || "",
              messageThreshold.toString(),
            );
            setdaiEquivThreshold(equivThresh || "");
          }
        } else setTokenThreshold("");
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      } finally {
        setFetchingToken(false);
      }
    })();
  }, [address, provider, peerAddress]);

  useEffect(() => {
    const handleConnectXmtp = async () => {
      if (connected || !signer) return;
      setConnecting(true);
      try {
        connectXmtp(signer);
        await initXmtp(signer);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      } finally {
        setConnecting(false);
      }
    };
    handleConnectXmtp();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  const handleSendMessage = async () => {
    if (!connected) return;
    await sendMessage(messageText);
    setMessageText("");
    scrollToBottom();
  };

  const isLoading = loading || connecting || fetchingToken;
  const zeroMessages = messages.length === 0;
  const peerHasToken = !!peerMetoken;
  const hasEnoughBalance =
    peerGateToken === "DAI"
      ? Number(daiEquivThreshold) === 0 || Number(balance) > Number(daiEquivThreshold)
      : Number(tokenThreshold) === 0 || Number(balance) > Number(tokenThreshold);
  const invalidUser = Object.entries(errors).length > 0;

  return (
    <Modal
      onClose={onClose}
      open={open}
      style={{
        borderRadius: "20px",
        maxWidth: "704px",
        width: "100%",
      }}
    >
      <Styled.Content>
        <Styled.HeaderSection>
          <Typography variant="ui_text3">Send Message</Typography>
          <IconButton
            onClick={onClose}
            style={{ display: "block", marginLeft: "auto", userSelect: "none" }}
          >
            <CloseOutlined />
          </IconButton>
        </Styled.HeaderSection>
        <Styled.MessagesSection style={{ height: "486px", width: "100%" }}>
          {zeroMessages ? (
            <ZeroMessagesInfo />
          ) : isLoading ? (
            <ChatSkeleton onlyMessages={true} />
          ) : (
            <MessageList messages={messages} messagesEndRef={messagesEndRef} />
          )}
          {invalidUser && <ErrorBanner />}
          {peerHasToken && !hasEnoughBalance && (
            <InEligiblibityBanner
              peerTokenSymbol={peerMetoken?.symbol || ""}
              peerGateToken={peerGateToken}
              peerName={peerProfile.username || ""}
              peerThreshold={tokenThreshold}
            />
          )}
        </Styled.MessagesSection>
        <Styled.ComposerSection>
          <Composer
            peerHasToken={peerHasToken}
            hasEnoughBalance={hasEnoughBalance && !invalidUser}
            messageText={messageText}
            setMessageText={setMessageText}
            handleSendMessage={handleSendMessage}
          />
        </Styled.ComposerSection>
      </Styled.Content>
    </Modal>
  );
};

const ZeroMessagesInfo = () => {
  return (
    <Styled.ZeroMessageInfoSection>
      <Typography variant="p_text5">No message history</Typography>
      <Typography variant="p_sm">You have not messaged this user, yet</Typography>
    </Styled.ZeroMessageInfoSection>
  );
};
