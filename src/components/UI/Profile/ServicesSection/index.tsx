import { ServiceDescription, ServicesWrapper } from "./styles";
import { IOrbisProfile } from "utilities/types";
import { IMetokenDetails } from "utilities/types/metoken";
import Button from "components/Button";
import { ServiceRow } from "./ServiceRow";
import { useWallet } from "hooks/useWallet";
import { useRouter } from "next/router";
import * as Styled from "./styles";
import { IUseBalances } from "hooks/contracts/useBalances";
import { useMemo, useState } from "react";
import theme from "styles/theme/theme";
import Image from "next/image";
import { SendFundsModal } from "components/SendFundsModal";
import { useMetokenContract } from "hooks/contracts/useMetokenContract";
import { ADDRESS_ZERO } from "web3/constants";
import { Signer } from "ethers";
import { getTransactionUrl } from "web3/helpers";
import { completeTransaction, createSpendTransaction } from "api/transactions";
import { ProfileChatModal } from "components/UI/Inbox/ChatSection/ProfileChatModal";
import { useAuth } from "contexts/Auth";
import { formatCurrency } from "utilities/helpers";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

interface ServiceComponentProps {
  profileAddress: string;
  metoken: IMetokenDetails | null;
  orbisProfile: IOrbisProfile | null;
  balances: IUseBalances;
}

const ServicesComponent = ({
  profileAddress,
  metoken,
  orbisProfile,
  balances,
}: ServiceComponentProps) => {
  const renderServices = orbisProfile?.services && orbisProfile?.services.length > 0;
  const { address, provider, signer } = useWallet();
  const { isConnected } = useAuth();
  const router = useRouter();

  console.log({ metoken, balances });

  // Send meTokens
  const [payment, setPayment] = useState("");
  const [paymentDescription, setPaymentDescription] = useState("");
  const [paymentTx, setPaymentTx] = useState("");
  const [fundsModalStatus, setFundsModalStatus] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  // Send Message
  const ownerAddress = orbisProfile?.address;
  const [openXmtpNewMessage, setOpenXmtpNewMessage] = useState(false);
  const [openWalletsModal, setOpenWalletsModal] = useState(false);

  const { transfer } = useMetokenContract(metoken?.address || ADDRESS_ZERO, signer as Signer);

  const handleOpenNewXmtpMessage = () => {
    if (isConnected) setOpenXmtpNewMessage(true);
    else setOpenWalletsModal(true);
  };

  const onSendMeToken = async () => {
    if (!(address && chainId && provider && metoken)) return;
    try {
      setModalMessage("Sending tokens");
      const tx = await transfer(profileAddress, payment, metoken.symbol);

      if (!tx) {
        // toast.error("Error sending meToken");
        return;
      }
      setPaymentTx(tx.hash);
      setPaymentTx(getTransactionUrl(Number(chainId), tx.hash));

      const dbTx = await createSpendTransaction({
        from: address,
        to: metoken.ownerAddress,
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

  const ownProfile =
    !!address &&
    !!orbisProfile &&
    !!orbisProfile.address &&
    address.toLowerCase() === orbisProfile.address.toLowerCase();

  const onAddUtility = () => {
    router.push("/settings?tab=services");
  };

  const formattedTargetTokenBalance = useMemo(() => {
    if (metoken?.symbol) {
      return formatCurrency(balances.meTokenBalance.toString(), metoken.symbol);
    } else {
      return "0";
    }
  }, []);

  const isOwner = metoken?.ownerAddress?.toLowerCase() === address?.toLowerCase();

  const [selectedService, setSelectedService] = useState(isOwner ? 1 : 0);

  return (
    <>
      <ServicesWrapper>
        <>
          <Styled.ServicesSelectInterface>
            {!isOwner && (
              <Styled.ServicesSelectPill
                style={{
                  background: selectedService === 0 ? theme.palette.glass100 : theme.palette.glass0,
                }}
                onClick={() => setSelectedService(0)}
              >
                {"Utilities"}
              </Styled.ServicesSelectPill>
            )}
            <Styled.ServicesSelectPill
              onClick={() => setSelectedService(1)}
              style={{
                background: selectedService === 1 ? theme.palette.glass100 : theme.palette.glass0,
              }}
            >
              {"Services"}
            </Styled.ServicesSelectPill>
          </Styled.ServicesSelectInterface>
        </>

        {selectedService === 0 && (
          <Styled.ServicesUtilitiesWrapper>
            {isOwner ? (
              <>
                <Styled.ServiceDescription>
                  We&apos;re sorry! You cannot modify your default utilities by the moment.
                </Styled.ServiceDescription>
                <Styled.ServiceDescription>Come back soon!</Styled.ServiceDescription>
              </>
            ) : (
              <>
                <Styled.EachServiceContainer>
                  <Styled.ServiceIconColumn>
                    <Image
                      alt="Send Message"
                      src="/images/profile/services/send-message.png"
                      width={16}
                      height={16}
                    />
                  </Styled.ServiceIconColumn>
                  <Styled.ServiceNameColumn>
                    <div>
                      <Styled.ServiceTitle>{"Send a message"}</Styled.ServiceTitle>
                      <Styled.ServiceSubTitle>Free</Styled.ServiceSubTitle>
                    </div>
                  </Styled.ServiceNameColumn>
                  <Styled.ServicePriceColumn>
                    <div>
                      <Styled.ServiceTitle>0 ${metoken?.symbol}</Styled.ServiceTitle>
                      <Styled.ServiceSubTitle>{"$0 USD"}</Styled.ServiceSubTitle>
                    </div>
                  </Styled.ServicePriceColumn>
                  <Styled.ServiceButtonColumn>
                    {isConnected ? (
                      <Button
                        style={{ borderRadius: "100px" }}
                        onClick={() => handleOpenNewXmtpMessage()}
                      >
                        Select
                      </Button>
                    ) : (
                      <Button style={{ borderRadius: "100px" }} disabled>
                        Select
                      </Button>
                    )}
                  </Styled.ServiceButtonColumn>
                </Styled.EachServiceContainer>

                <Styled.EachServiceContainer>
                  <Styled.ServiceIconColumn>
                    <Image
                      alt="Pay"
                      src="/images/profile/services/pay-or-tip.png"
                      width={16}
                      height={16}
                    />
                  </Styled.ServiceIconColumn>
                  <Styled.ServiceNameColumn>
                    <div>
                      <Styled.ServiceTitle>{"Pay or tip"}</Styled.ServiceTitle>
                      <Styled.ServiceSubTitle>{"Paid"}</Styled.ServiceSubTitle>
                    </div>
                  </Styled.ServiceNameColumn>
                  <Styled.ServicePriceColumn>
                    <div>
                      <Styled.ServiceTitle>&infin; ${metoken?.symbol}</Styled.ServiceTitle>
                      <Styled.ServiceSubTitle>$&infin; USD</Styled.ServiceSubTitle>
                    </div>
                  </Styled.ServicePriceColumn>
                  <Styled.ServiceButtonColumn>
                    {isConnected ? (
                      <Button
                        style={{ borderRadius: "100px" }}
                        onClick={() => setFundsModalStatus("Open")}
                      >
                        Select
                      </Button>
                    ) : (
                      <Button style={{ borderRadius: "100px" }} disabled>
                        Select
                      </Button>
                    )}
                  </Styled.ServiceButtonColumn>
                </Styled.EachServiceContainer>
              </>
            )}
          </Styled.ServicesUtilitiesWrapper>
        )}
        {selectedService === 1 && (
          <>
            <Styled.ServicesUtilitiesWrapper>
              {renderServices &&
                metoken &&
                orbisProfile?.services?.map((service, index) => {
                  return (
                    <ServiceRow
                      key={index}
                      service={service}
                      ownProfile={ownProfile}
                      profile={orbisProfile}
                      metoken={metoken}
                      balances={balances}
                    />
                  );
                })}
              {!renderServices && isOwner && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <Styled.ServiceDescription>
                    You have not added any services yet
                  </Styled.ServiceDescription>
                  <div>
                    <Button variant="secondary" size="small" rounded onClick={onAddUtility}>
                      Add utility
                    </Button>
                  </div>
                </div>
              )}
              {!renderServices && !isOwner && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <ServiceDescription>
                    {orbisProfile?.username} has not added any utilities yet
                  </ServiceDescription>
                </div>
              )}
            </Styled.ServicesUtilitiesWrapper>
          </>
        )}
      </ServicesWrapper>

      {metoken && (
        <SendFundsModal
          amount={payment}
          balance={formattedTargetTokenBalance}
          balanceLocked={metoken.balanceLocked}
          description={paymentDescription}
          hubId={metoken.hubId}
          open={!!fundsModalStatus}
          onClose={() => setFundsModalStatus("")}
          onFinish={onSendMeToken}
          ownerAddress={profileAddress}
          ownerImage={orbisProfile?.pfp || ""}
          ownerName={orbisProfile?.username}
          pooled={metoken.balancePooled}
          sending={!!paymentTx}
          setAmount={setPayment}
          tokenAddress={metoken.address}
          setDescription={setPaymentDescription}
          success={fundsModalStatus === "Success"}
          supply={metoken.supply}
          tokenSymbol={metoken?.symbol}
        />
      )}

      {openXmtpNewMessage && ownerAddress && (
        <ProfileChatModal
          open={openXmtpNewMessage}
          peerAddress={ownerAddress}
          peerProfile={orbisProfile}
          onClose={() => setOpenXmtpNewMessage(false)}
        />
      )}
    </>
  );
};

export default ServicesComponent;
