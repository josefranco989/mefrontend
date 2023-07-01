import { CircularProgress, Fade, IconButton, Modal, Typography } from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import { Connector, useConnect } from "wagmi";
import { FC, useState } from "react";
import { useAuth } from "contexts/Auth";
import * as Styled from "../styled";

interface WalletsModalProps {
  open: boolean;
  onClose: () => void;
}

const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 5;

export const WalletsModal: FC<WalletsModalProps> = ({ open, onClose: handleClose }) => {
  const [triedConnectorId, setTriedConnectorId] = useState("");

  const { connectors } = useConnect();
  const { connectWallet, loading } = useAuth();

  const handleWalletConnect = async (connector: Connector) => {
    try {
      if (connector.id === "walletConnect") {
        handleClose();
      }
      setTriedConnectorId(connector.id);
      await connectWallet(connector, chainId);
      handleClose();
    } catch (error: any) {
      console.log(error.message);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      closeAfterTransition
      sx={{ backdropFilter: "blur(1px)" }}
    >
      <Fade in={open} timeout={100}>
        <Styled.ConnectorModalBox>
          <Styled.Header>
            <Typography variant="ui_text5" color="glass0">
              Choose Wallet
            </Typography>
            <IconButton sx={{ color: "glass0" }} onClick={handleClose}>
              <CloseOutlined />
            </IconButton>
          </Styled.Header>
          {connectors.map(connector => {
            return (
              <Styled.ConnectButton
                variant="contained"
                onClick={() => handleWalletConnect(connector)}
                key={connector.id}
              >
                {connector.name}
                <div style={{ display: "flex", alignItems: "center" }}>
                  {loading && triedConnectorId === connector.id && (
                    <CircularProgress size={24} sx={{ mr: "12px", color: "#FFF" }} />
                  )}
                  <Styled.Avatar
                    src={`/images/logos/${connector.name.toLowerCase()}_logo.svg`}
                  ></Styled.Avatar>
                </div>
              </Styled.ConnectButton>
            );
          })}
        </Styled.ConnectorModalBox>
      </Fade>
    </Modal>
  );
};
