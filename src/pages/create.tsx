import { useState, useEffect } from "react";
import MainLayout from "components/Layouts/MainLayout";
import { Heading } from "components/UI/Settings/styles";
import {
  Banner,
  Container,
  Form,
  Info,
  InfoHeading,
  InfoParagraph,
  Inputs,
  Section,
  ComponentSection,
  ComponentWrapper,
  Content,
} from "components/UI/CreateToken/styles";
import SecondarySidebar from "components/UI/CreateToken/SecondarySidebar/SecondarySidebar";
import { useSearchParams } from "next/navigation";
import { getHubDetailsFromServer } from "web3/hub";
import { getBalance } from "web3/balance";
import { formatCurrency } from "utilities/helpers";
import { useWallet } from "hooks/useWallet";
import { HubDetails } from "web3/types";
import { getRandomAvatar, getRandomIpfsBanner } from "utilities/helpers/upload";
import { createMetoken, getMetoken } from "web3/metoken";
import { toast } from "react-toastify";
import { getTransactionUrl, hasApprovedDaiAllowance } from "web3/helpers";
import { useRouter } from "next/router";
// Steps
import ProfileStep from "components/UI/CreateToken/Steps/ProfileStep";
import TokenStep from "components/UI/CreateToken/Steps/TokenStep";
import PriceStep from "components/UI/CreateToken/Steps/PriceStep";
import SupplyStep from "components/UI/CreateToken/Steps/SupplyStep";
import { IInitializeUserArgs } from "api/users/types";
import { onApprove } from "web3/approve";
import { useAuth } from "contexts/Auth";
import { ICreateTokenData } from "components/UI/CreateToken/types";
import { WalletConnectButton } from "components/WalletButton";
import theme from "styles/theme/theme";
import { useOrbisContext } from "contexts/Orbis";
import { InteractionModal } from "components/InteractionModal";
import { ADDRESS_ZERO } from "web3/constants";
import { withMetoken } from "hoc/withMetoken";
import { HeadMeta } from "components/HeadMetaData";

const stepTabMap = new Map<string, number>([
  ["profile", 1],
  ["token", 2],
  ["price", 3],
  ["supply", 4],
]);

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;

const CreateToken = () => {
  const router = useRouter();

  const { isConnected: orbisConnected, connect } = useOrbisContext();

  const { isConnected, initializeProfile } = useAuth();
  const { address, provider, ensName, signer } = useWallet();

  const [balance, setBalance] = useState(0);

  const [hub, setHub] = useState<HubDetails | undefined>(undefined);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [transactionUrl, setTransactionUrl] = useState("");

  useEffect(() => {
    (async () => {
      if (!address || !provider || !process.env.NEXT_PUBLIC_DAI_CONTRACT) return;
      // FIXME: Without provider...
      const hubDetails = await getHubDetailsFromServer();
      if (hubDetails) setHub(hubDetails);
      // TODO: Add functionality for token dropdown menu
      const res = await getBalance(provider, process.env.NEXT_PUBLIC_DAI_CONTRACT, address);
      setBalance(Number(formatCurrency(res, "DAI")));
    })();
    // eslint-disable-next-line
  }, [address, provider]);

  const [createTokenData, setCreateTokenData] = useState<ICreateTokenData>({
    username: "",
    description: "",
    avatar: "",
    cover: "",
    depositAmount: "",
    email: "",
    tokenName: "",
    tokenSymbol: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "tokenSymbol") {
      if (value.length <= 5)
        setCreateTokenData({
          ...createTokenData,
          [name]: value.replace(/\$/, "").toUpperCase(),
        });
      return;
    }
    if (name === "depositAmount") {
      if (!isNaN(Number(value)) && Number(value) >= 0)
        setCreateTokenData({
          ...createTokenData,
          [name]: value,
        });
      return;
    }
    setCreateTokenData({
      ...createTokenData,
      [name]: value,
    });
  };

  const handleSetTokenData = (name: string, value: string) => {
    setCreateTokenData({
      ...createTokenData,
      [name]: value,
    });
  };

  const handleComplete = async () => {
    if (!orbisConnected) {
      if (signer) await connect(signer);
      return;
    }
    if (
      !(
        chainId &&
        hub &&
        provider &&
        address &&
        process.env.NEXT_PUBLIC_DAI_CONTRACT &&
        process.env.NEXT_PUBLIC_VAULT_CONTRACT
      )
    ) {
      toast.error("Please, complete all the fields to continue.");
      return;
    }

    // Creating status
    setShowModal(true);
    setModalMessage("Creating your meToken profile");

    const randomBanner = getRandomIpfsBanner();
    const randomAvatar = await getRandomAvatar(address);

    if (createTokenData.depositAmount !== "" && createTokenData.depositAmount !== "0") {
      setModalMessage("Approving DAI");
      try {
        const hasApproved = await hasApprovedDaiAllowance(provider, signer, address);
        if (!hasApproved) {
          const tx = await onApprove(
            provider,
            signer,
            process.env.NEXT_PUBLIC_DAI_CONTRACT,
            process.env.NEXT_PUBLIC_VAULT_CONTRACT,
          );
          await tx.wait();
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log("Error: ", error);
        toast.error("Error occurred when approving DAI.");
        setShowModal(false);
        setModalMessage("");
        setTransactionUrl("");
        return;
      }
    }

    setModalMessage("Creating your meToken");
    const cleansedDepositAmount =
      createTokenData.depositAmount === "" ? "0" : createTokenData.depositAmount;

    try {
      // Execute TX only from sender (not code yet)
      const tx = await createMetoken(
        // FIXME: Adapt types from wagmi provider to ethers/Web3Provider
        provider,
        signer,
        createTokenData.tokenName,
        createTokenData.tokenSymbol,
        cleansedDepositAmount,
        address,
        hub.id,
      );

      if (!tx) {
        console.log("ERROR ON TX");
        setShowModal(false);
        setModalMessage("");
        toast.error("Transaction failed.");
        return;
      }

      const transactionUrl = getTransactionUrl(+chainId, tx.hash);
      setTransactionUrl(transactionUrl);
      await tx.wait();
      toast.success("meToken created!");
      setModalMessage("Updating your meToken profile");

      const metoken = await getMetoken(address);

      const updateProfileArgs: IInitializeUserArgs = {
        address: address,
        username: createTokenData.username,
        description: createTokenData.description,
        email: createTokenData.email,
        ens: ensName || "",
        pfp: createTokenData.avatar != "" ? createTokenData.avatar : randomAvatar.src,
        cover: createTokenData.cover != "" ? createTokenData.cover : randomBanner.src,
        metoken: {
          address: metoken?.address || ADDRESS_ZERO,
          name: createTokenData.tokenName,
          symbol: createTokenData.tokenSymbol,
        },
      };
      await initializeProfile(updateProfileArgs);
      router.push("/discover");
    } catch (e) {
      toast.error("Error!");
      console.log("Error on: ", e);
    } finally {
      setShowModal(false);
      setModalMessage("");
      setTransactionUrl("");
    }
  };

  const searchParams = useSearchParams();
  const landingTab = searchParams.get("tab");

  const getTabStep = () => {
    if (!landingTab) return 1;
    const tabStep = stepTabMap.get(landingTab);
    return tabStep || 1;
  };

  const [step, setStep] = useState<number>(getTabStep);

  return (
    <MainLayout>
      <HeadMeta />
      <Content>
        <Heading>{"Create your meToken"}</Heading>
        {!isConnected && (
          <Container>
            <Banner
              style={{ backgroundImage: `url(/images/newmetoken/create-metoken-banner.png)` }}
            />
            <Form>
              <Section>
                <Info>
                  <InfoHeading>{"Connect to Ceramic"}</InfoHeading>
                  <InfoParagraph>
                    {"Before you create your own meToken, you need to connect toCeramic."}
                  </InfoParagraph>
                </Info>
                <Inputs>
                  <WalletConnectButton
                    text={"Connect your wallet"}
                    style={{
                      width: "100%",
                      marginTop: "24px",
                      backgroundColor: theme.palette.glass700,
                      color: "white",
                    }}
                  />
                </Inputs>
              </Section>
            </Form>
          </Container>
        )}
        {isConnected && (
          <ComponentSection>
            <SecondarySidebar step={step} setStep={setStep} />
            <ComponentWrapper>
              {step === 1 && (
                <ProfileStep
                  createTokenData={createTokenData}
                  setStep={setStep}
                  handleInputChange={handleInputChange}
                  handleSetTokenData={handleSetTokenData}
                />
              )}
              {step === 2 && (
                <TokenStep
                  createTokenData={createTokenData}
                  setStep={setStep}
                  handleInputChange={handleInputChange}
                />
              )}
              {step === 3 && <PriceStep setStep={setStep} />}
              {step === 4 && (
                <SupplyStep
                  createTokenData={createTokenData}
                  handleSetTokenData={handleSetTokenData}
                  handleInputChange={handleInputChange}
                  balance={balance}
                  setStep={setStep}
                  handleComplete={handleComplete}
                />
              )}
            </ComponentWrapper>
          </ComponentSection>
        )}
      </Content>
      <InteractionModal
        onClose={() => setShowModal(false)}
        open={showModal}
        text={modalMessage}
        txUrl={transactionUrl}
      />
    </MainLayout>
  );
};

export default withMetoken(CreateToken);
