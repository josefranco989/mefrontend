import { styled } from "@mui/material/styles";
import { Breakpoints } from "styles/theme/breakpoints";
import ProfileAvatar from "./Avatar";
import { Typography, TypographyProps, useMediaQuery } from "@mui/material";
import ProfileBio from "./ProfileBio";
import { breakpoints } from "styles/theme";
import { formatCurrency, getShortenedAddress, parseIpfsImage } from "utilities/helpers";
import { PROFILE_BANNERS } from "utilities/constants/banners";
import { ADDRESS_ZERO } from "web3/constants";
import { IOrbisProfile } from "utilities/types";
import { IMetokenDetails } from "utilities/types/metoken";
import { SendFundsModal } from "components/SendFundsModal";
import { useEffect, useRef, useState } from "react";
import { useWallet } from "hooks/useWallet";
import { useMetokenContract } from "hooks/contracts/useMetokenContract";
import { getTransactionUrl } from "web3/helpers";
import { createSpendTransaction } from "api/transactions";
import { completeTransaction } from "api/transactions";
import { useXmtp } from "contexts/Xmtp";
import ProfileSocialDetails from "./ProfileSocialDetails";
import { Signer } from "ethers";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

interface ProfileHeaderProps {
  profile?: IOrbisProfile | null;
  token: IMetokenDetails | null;
  id: string;
  // socialLinks: Record<'github' | 'twitter', string | null>;
}

const ProfileBanner = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.glass900,
  backgroundPosition: "center",
  backgroundSize: "cover",
  borderRadius: "0px",
  height: "222px",
  width: "100%",
  [`@media (min-width: ${Breakpoints.sm}px)`]: {
    borderRadius: "8px",
    height: "160px",
  },
}));

const AvatarContainer = styled("div")(({}) => ({
  position: "absolute",
  left: "50%",
  bottom: 0,
  transform: "translate(-50%, 50%)",
  [`@media (min-width: ${Breakpoints.sm}px)`]: {
    left: "50px",
    transform: "translate(0, 50%)",
  },
}));

const ProfileInfoContainer = styled("div")(({}) => ({
  marginTop: "80px",
  paddingLeft: "32px",
  paddingRight: "32px",
  textAlign: "center",
  [`@media (min-width: ${Breakpoints.sm}px)`]: {
    paddingRight: "0px",
    textAlign: "left",
  },
}));

const ProfileNameAndTokenContainer = styled("div")(({}) => ({
  marginTop: "10px",
}));

const ProfileActionsAndSocialsContainer = styled("div")(({}) => ({
  alignItems: "center",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  marginTop: "32px",
  [`@media (min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
    gap: "0px",
    justifyContent: "space-between",
  },
}));

const TokenSymbol = styled(Typography)<TypographyProps>(({ theme }) => ({
  cursor: "pointer",
  marginTop: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  "& > svg > path": {
    stroke: theme.palette.glass600,
  },
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    marginTop: "16px",
    justifyContent: "flex-start",
  },
}));

const ProfileContainer = ({ profile, token, id }: ProfileHeaderProps) => {
  const [balance, setBalance] = useState("0");
  const [payment, setPayment] = useState("");
  const [paymentDescription, setPaymentDescription] = useState("");
  const [paymentTx, setPaymentTx] = useState("");
  const [fundsModalStatus, setFundsModalStatus] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const askedOnce = useRef(false);
  const { address, provider, signer } = useWallet();
  const { connected, connectXmtp, initXmtp } = useXmtp();

  const [ensName, setEnsName] = useState<string | null>(null);

  const { transfer, balanceOf } = useMetokenContract(
    token?.address || ADDRESS_ZERO,
    signer as Signer,
  );

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const onSendMeToken = async () => {
    if (!(address && chainId && provider && token)) return;
    try {
      setModalMessage("Sending tokens");
      const tx = await transfer(id, payment, token.symbol);

      if (!tx) {
        // toast.error("Error sending meToken");
        return;
      }
      setPaymentTx(tx.hash);
      setPaymentTx(getTransactionUrl(Number(chainId), tx.hash));

      const dbTx = await createSpendTransaction({
        from: address,
        to: token.ownerAddress,
        hash: tx.hash,
      });
      await tx.wait(2);

      if (!dbTx) {
        // eslint-disable-next-line no-console
        console.error("Failed to email meToken owner");
      }

      const { status } = await tx.wait();

      if (dbTx) {
        const success = await completeTransaction({ hash: dbTx.hash });
        if (!success) {
          // eslint-disable-next-line no-console
          console.error("Failed to email meToken owner");
        }
      }

      // if (!connected) {
      //   toast.error("Private memo could not be sent");
      // } else if (Object.entries(errors).length === 0) {
      //   await sendMessage(paymentDescription);
      // } else {
      //   toast.error(errors.invalidRecipient);
      // }

      if (status === 1) {
        // await updateMeTokenState();
        setPaymentTx("");
        setFundsModalStatus("Success");
        // toast.success("meToken successfully sent");
        // refresh();
      } else {
        setPaymentTx("");
        // toast.error("Error sending meToken");
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      setPaymentTx("");
      setFundsModalStatus("");
      // toast.error("Error sending meToken");
    } finally {
      setModalMessage("");
      setPaymentTx("");
    }
  };

  useEffect(() => {
    if (!(address && token)) return;
    (async () => {
      const fetchedMetokenBalance = await balanceOf(address);
      setBalance(formatCurrency(fetchedMetokenBalance.toString(), token.symbol));
    })();
    // eslint-disable-next-line
  }, [token, address]);

  useEffect(() => {
    if (!connected && signer && fundsModalStatus !== "" && !askedOnce.current) {
      (async () => {
        connectXmtp(signer);
        await initXmtp(signer);
      })();
      askedOnce.current = true;
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fundsModalStatus, connected, signer]);

  useEffect(() => {
    (async () => {
      provider && setEnsName(await provider.lookupAddress(id));
    })();
    // eslint-disable-next-line
  }, [id, provider]);

  const redirectToTokenPage = () => {
    const host = chainId === "5" ? "https://goerli.etherscan.io" : "https://etherscan.io";
    window.open(`${host}/token/${token?.address}`, "_blank");
  };

  return (
    <div>
      <div style={{ position: "relative" }}>
        <ProfileBanner
          style={{
            backgroundImage: profile?.cover
              ? `url(${parseIpfsImage(profile?.cover)})`
              : `url(${PROFILE_BANNERS.bannerOne})`,
          }}
        />
        <AvatarContainer>
          <ProfileAvatar address={id || ADDRESS_ZERO} image={profile?.pfp} />
        </AvatarContainer>
      </div>

      <ProfileInfoContainer>
        <ProfileNameAndTokenContainer>
          <Typography variant="ui_text2" color="glass800">
            {profile?.username || getShortenedAddress(id, 4)}
          </Typography>
          <TokenSymbol variant="ui_base" color="glass600" onClick={redirectToTokenPage}>
            ${token?.symbol}
          </TokenSymbol>
        </ProfileNameAndTokenContainer>
        {sm && <ProfileBio bio={profile?.description} />}

        {profile && (
          <>
            {sm && (
              <ProfileActionsAndSocialsContainer>
                {/* <ProfileActions setFundsModalStatus={setFundsModalStatus} profile={profile} /> */}
                <ProfileSocialDetails
                  ensName={ensName}
                  id={id}
                  metoken={token}
                  github={profile.github || ""}
                  twitter={profile.twitter || ""}
                  // socialLinks={socialLinks}
                />
              </ProfileActionsAndSocialsContainer>
            )}

            {!sm && (
              <ProfileActionsAndSocialsContainer>
                <ProfileSocialDetails
                  ensName={ensName}
                  id={id}
                  metoken={token}
                  github={profile.github || ""}
                  twitter={profile.twitter || ""}
                  // socialLinks={socialLinks}
                />
                <ProfileBio bio={profile?.description} />
                {/* <ProfileActions setFundsModalStatus={setFundsModalStatus} profile={profile} /> */}
              </ProfileActionsAndSocialsContainer>
            )}
          </>
        )}
      </ProfileInfoContainer>

      {token && (
        <SendFundsModal
          amount={payment}
          balance={balance}
          balanceLocked={token.balanceLocked}
          description={paymentDescription}
          hubId={token.hubId}
          open={!!fundsModalStatus}
          onClose={() => setFundsModalStatus("")}
          onFinish={onSendMeToken}
          ownerAddress={id}
          ownerImage={profile?.pfp || ""}
          ownerName={profile?.username}
          pooled={token.balancePooled}
          sending={!!paymentTx}
          setAmount={setPayment}
          tokenAddress={token.address}
          setDescription={setPaymentDescription}
          success={fundsModalStatus === "Success"}
          supply={token.supply}
          tokenSymbol={token?.symbol}
        />
      )}
    </div>
  );
};

export default ProfileContainer;
