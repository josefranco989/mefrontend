import CustomInput from "components/Input/CustomInput";
import { Modal } from "components/Modal";
import { useXmtp } from "contexts/Xmtp";
import { useWallet } from "hooks/useWallet";
import { ethers } from "ethers";
import { useConversation } from "hooks/useConversations";
import { InboxLocation } from "Locations";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import Button from "components/Button";
import { IconButton, Typography, useMediaQuery } from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import * as Styled from "./styles";
import { breakpoints } from "styles/theme";
import { useRouter } from "next/router";

interface INewConversationModal {
  onClose: () => void;
  prefilledAddress?: string;
  open: boolean;
}

export const NewConversationModal = ({
  onClose,
  prefilledAddress = "",
  open,
}: INewConversationModal): JSX.Element => {
  const [message, setMessage] = useState("");
  const [recipient, setRecipient] = useState<string>(prefilledAddress);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const checkSumAddress = useMemo(() => {
    const isValid = ethers.utils.isAddress(recipient);
    if (!isValid) return "";
    else return ethers.utils.getAddress(recipient);
  }, [recipient]);

  const { client, connected, connectXmtp, initXmtp } = useXmtp();
  const { signer } = useWallet();
  const { sendMessage, errors } = useConversation(checkSumAddress);

  const onStartConversation = useCallback(async () => {
    if (!(message && recipient && client)) return;
    setIsSendingMessage(true);
    try {
      await sendMessage(message);
      toast.success("Message sent");
      if (location.pathname !== InboxLocation) {
        router.push({ pathname: InboxLocation, query: { recipient } });
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    } finally {
      setIsSendingMessage(false);
      setRecipient("");
      onClose();
    }
  }, [message, recipient, onClose, sendMessage, client, history, location.pathname]);

  useEffect(() => {
    handleConenctXmtp();
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleConenctXmtp = async () => {
    if (connected || !signer) return;
    setLoading(true);
    try {
      connectXmtp(signer);
      await initXmtp(signer);
      setLoading(false);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
      setLoading(false);
    }
  };

  const startConversationBtnDisabled = !recipient || !message || Object.entries(errors).length > 0;

  const handleModalClose = () => {
    setMessage("");
    setRecipient("");
    onClose();
  };

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <Modal
      onClose={handleModalClose}
      open={open}
      style={{
        borderRadius: sm ? "12px" : "0px",
        height: sm ? "auto" : "100vh",
        width: sm ? "512px" : "100vw",
      }}
    >
      <Styled.Content>
        <IconButton
          onClick={() => onClose()}
          style={{ display: "block", marginLeft: "auto", userSelect: "none" }}
        >
          <CloseOutlined />
        </IconButton>
        <Typography variant="p_base" sx={{ mb: "4px", alignSelf: "flex-start" }}>
          Recipient Address:
        </Typography>
        <CustomInput
          name="recipient"
          style={{ marginBottom: "20px", width: "100%" }}
          inputStyles={{ padding: "16px 12px" }}
          onChange={e => setRecipient(e.target.value)}
          placeholder={"0x1a2b3c..."}
          value={recipient}
          error={recipient !== "" ? errors.invalidRecipient : ""}
        />
        <Typography variant="p_base" sx={{ mb: "4px", alignSelf: "flex-start" }}>
          First Message:
        </Typography>
        <CustomInput
          name="message"
          style={{ marginBottom: "20px", width: "100%" }}
          inputStyles={{ padding: "16px 12px" }}
          onChange={e => setMessage(e.target.value)}
          placeholder={"Message"}
          value={message}
        />
        <Button
          disabled={startConversationBtnDisabled}
          loading={isSendingMessage}
          onClick={connected ? onStartConversation : handleConenctXmtp}
          style={{
            width: "100%",
            fontSize: "14px",
            padding: "14px 12px",
          }}
        >
          {connected ? "Start Conversation" : loading ? "Connecting..." : "Connect XMTP"}
        </Button>
      </Styled.Content>
    </Modal>
  );
};
