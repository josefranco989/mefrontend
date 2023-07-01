import { useEffect, useState } from "react";
import { Connector } from "wagmi";
import { useWallet } from "hooks/useWallet";
import { CircularProgress, Fade, IconButton, Modal, Typography } from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import { formatAddress } from "utilities/helpers";
import { parseIpfsImage } from "utilities/helpers/web3";
import { useAuth } from "contexts/Auth";
import makeBlockie from "ethereum-blockies-base64";
import { ADDRESS_ZERO } from "web3/constants";
import theme from "styles/theme/theme";
import * as Styled from "./styled";

const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 5;

export function WalletConnectButton({ text, style }: { text?: string; style?: any }) {
  const [open, setOpen] = useState(false);
  const [buttonText, setButtonText] = useState("Connecting...");
  const [avatarImg, setAvatarImg] = useState("");
  const [triedConnectorId, setTriedConnectorId] = useState("");

  const [showPopover, setShowPopover] = useState(false);

  const handleClose = () => setOpen(false);

  const { address, connectors, ensName } = useWallet();
  const { connectWallet, orbisProfile, publicProfile, loading, disconnectWallet, isConnected } =
    useAuth();

  const profile = orbisProfile || publicProfile;

  useEffect(() => {
    if (loading) {
      setButtonText("Connecting...");
      return;
    }
    if (!isConnected) {
      setButtonText("Connect Wallet");
      return;
    }
    const formattedAddress = formatAddress(address, ensName);
    setButtonText(formattedAddress);
    setAvatarImg(parseIpfsImage(profile?.pfp || "") || makeBlockie(address || ADDRESS_ZERO));
  }, [isConnected, loading, profile, address, ensName]);

  const handleWalletButtonClick = () => {
    if (!isConnected) {
      setOpen(true);
      return;
    }
    setShowPopover(!showPopover);
  };

  const handleDisconnectWallet = () => {
    setShowPopover(false);
    disconnectWallet();
    setTriedConnectorId("");
    setAvatarImg("");
  };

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
    <>
      <Styled.WalletButton
        variant="outlined"
        onClick={handleWalletButtonClick}
        // onClick={() => setShowPopover(!showPopover)}
        style={{
          ...style,
        }}
      >
        {avatarImg !== "" && <Styled.Avatar src={avatarImg} />}
        <Typography sx={{ textTransform: "none" }} variant="ui_sm">
          {text || buttonText}
        </Typography>
      </Styled.WalletButton>

      <div
        style={{
          ...theme.typography.ui_sm,
          backgroundColor: theme.palette.glass100,
          border: `1px solid ${theme.palette.glass300}`,
          borderRadius: "8px",
          bottom: "-38px",
          color: theme.palette.glass400,
          cursor: "pointer",
          opacity: showPopover ? 1 : 0,
          padding: "8px",
          position: "absolute",
          textAlign: "center",
          transform: !showPopover ? "translateY(-20px) scale(0)" : "",
          transition: ".3s transform",
          width: "100%",
        }}
        onClick={handleDisconnectWallet}
      >
        Logout
      </div>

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
    </>
  );
}
