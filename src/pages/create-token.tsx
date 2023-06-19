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
import { useAuth } from "contexts/Auth";
import { useSearchParams } from "next/navigation";
import { getHubDetails, getHubDetailsFromServer } from "web3/hub";
import { getBalance } from "web3/balance";
import { formatCurrency } from "utilities/helpers";
import { useOrbisContext } from "contexts/Orbis";
import { useWallet } from "hooks/useWallet";
import { useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { HubDetails } from "web3/types";
import { getRandomAvatar, getRandomIpfsBanner } from "utilities/helpers/upload";
import { createMetoken, getMetoken } from "web3/metoken";
import { toast } from "react-toastify";
import { getTransactionUrl, hasApprovedDaiAllowance } from "web3/helpers";
import { updateProfile, initializeProfile } from "api/users";
import { useRouter } from "next/router";
// Status
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
// Steps
import ProfileStep from "components/UI/CreateToken/Steps/ProfileStep";
import TokenStep from "components/UI/CreateToken/Steps/TokenStep";
import PriceStep from "components/UI/CreateToken/Steps/PriceStep";
import SupplyStep from "components/UI/CreateToken/Steps/SupplyStep";
import { IInitializeUserArgs, IUpdateUserArgs } from "api/users/types";
import Button from "components/Button";
import { onApprove } from "web3/approve";
import MetokenInteractionModal from "components/Modal/MeTokenInteractionModal";

const stepTabMap = new Map<string, number>([
  ["profile", 1],
  ["services", 2],
  ["apps", 3],
  ["notifications", 4],
]);

const CreateToken = () => {
  const router = useRouter();

  const { hasMigrated, loading, orbisProfile } = useAuth();
  const { isConnected, isConnecting, connect, updateOrbisPorifle } = useOrbisContext();
  const { address, provider, ensName, signer } = useWallet();

  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;

  const xs = useMediaQuery(`(min-width: ${breakpoints.xs}px)`);

  const [depositAmount, setDepositAmount] = useState("");
  const [email, setEmail] = useState("");
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [devconCode, setDevconCode] = useState("");

  const [balance, setBalance] = useState(0);
  const [creating, setCreating] = useState(false);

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
      setBalance(Number(formatCurrency(res, tokenSymbol)));
    })();
    // eslint-disable-next-line
  }, [address, provider]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    switch (name) {
      case "username":
        setUsername(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "description":
        setDescription(value);
        break;
      case "metoken-name":
        setTokenName(value);
        break;
      case "metoken-symbol":
        if (value.length <= 5) setTokenSymbol(value.replace(/\$/, "").toUpperCase());
        break;
      case "amount":
        if (!isNaN(Number(value)) && Number(value) >= 0) setDepositAmount(value);
        break;
      case "devcon-code":
        setDevconCode(value);
        break;
      default:
        return;
    }
  };

  const handleComplete = async () => {
    console.log(username, email, tokenName, tokenSymbol, depositAmount);

    if (
      !(
        chainId &&
        hub &&
        provider &&
        address &&
        tokenName &&
        tokenSymbol &&
        process.env.NEXT_PUBLIC_DAI_CONTRACT &&
        process.env.NEXT_PUBLIC_VAULT_CONTRACT
      )
    ) {
      toast.error("Please, complete all the fields to continue.");
      return;
    }

    // Creating status
    setCreating(true);
    setShowModal(true);
    setModalMessage("Creating your meToken profile");

    const defaultPayload = {
      address: "",
      description: "",
      email: "",
      name: "",
      ens: "",
      username: "",
      image: {
        original: {
          src: "",
          mimeType: "",
          height: 0,
          width: 0,
        },
      },
      background: {
        original: {
          src: "",
          mimeType: "",
          height: 0,
          width: 0,
        },
      },
      meToken: null,
      metokenAddress: "",
      metokenName: "",
      metokenSymbol: "",
    };

    // FIXME: Backend is returning 404
    // const res = await initializeProfile(defaultPayload);

    const randomBanner = getRandomIpfsBanner();
    const randomAvatar = await getRandomAvatar(address);

    if (depositAmount !== "" && depositAmount !== "0") {
      console.log("Approving DAI....");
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
        setCreating(false);
        setShowModal(false);
        setModalMessage("");
        setTransactionUrl("");
        return;
      }
    }

    setModalMessage("Creating your meToken");
    const cleansedDepositAmount = depositAmount === "" ? "0" : depositAmount;

    try {
      // Execute TX only from sender (not code yet)
      const tx = await createMetoken(
        // FIXME: Adapt types from wagmi provider to ethers/Web3Provider
        provider,
        signer,
        tokenName,
        tokenSymbol,
        cleansedDepositAmount,
        address,
        hub.id,
      );

      console.log("> executed tx: ", tx);

      if (!tx) {
        console.log("ERROR ON TX");
        setShowModal(false);
        setCreating(false);
        setModalMessage("");
        toast.error("Transaction failed.");
        return;
      }

      const transactionUrl = getTransactionUrl(+chainId, tx.hash);
      console.log("> txUrl: ", transactionUrl);

      setTransactionUrl(transactionUrl);

      if (devconCode === "") await tx.wait();

      toast.success("meToken created!");
      setModalMessage("Updating your meToken profile");

      const metoken = await getMetoken(address);

      // TODO must have metoken by this time.
      if (!metoken) return;
      console.log("> created meToken: ", metoken);

      const updateProfileArgs: IInitializeUserArgs = {
        address: address,
        description: "",
        email,
        ens: ensName || "",
        username,
        pfp: randomAvatar.src,
        cover: randomBanner.src,
        metokenAddress: metoken?.address,
        metokenName: tokenName,
        metokenSymbol: tokenSymbol,
      };

      console.log("> updating metoken with attrs: ", updateProfileArgs);

      const serverResponse = await initializeProfile(updateProfileArgs);

      console.log("> updated: ", serverResponse);

      console.log(tx);
      router.push("/discover");
    } catch (e) {
      toast.error("Error!");
      console.log("Error on: ", e);
    } finally {
      setCreating(false);
      setShowModal(false);
      setModalMessage("");
      setTransactionUrl("");
    }
  };

  // const { search } = useLocation();
  const searchParams = useSearchParams();
  const landingTab = searchParams.get("tab");

  const getTabStep = () => {
    if (!landingTab) return 1;
    const tabStep = stepTabMap.get(landingTab);
    return tabStep || 1;
  };

  const [step, setStep] = useState<number>(getTabStep);

  return (
    <>
      <MainLayout>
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
                    <Button
                    // Fix Types
                    // onClick={connect}
                    >
                      Connect
                    </Button>
                  </Inputs>
                </Section>
              </Form>
            </Container>
          )}

          {isConnected && (
            <>
              <ComponentSection>
                <SecondarySidebar step={step} setStep={setStep} />

                <ComponentWrapper>
                  {step === 1 && (
                    <ProfileStep
                      username={username}
                      email={email}
                      description={description}
                      setStep={setStep}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {step === 2 && (
                    <TokenStep
                      tokenName={tokenName}
                      tokenSymbol={tokenSymbol}
                      setStep={setStep}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {step === 3 && <PriceStep setStep={setStep} />}
                  {step === 4 && (
                    <SupplyStep
                      depositAmount={depositAmount}
                      setDepositAmount={setDepositAmount}
                      balance={balance}
                      tokenSymbol={tokenSymbol}
                      setStep={setStep}
                      handleComplete={handleComplete}
                    />
                  )}
                </ComponentWrapper>
              </ComponentSection>
            </>
          )}
        </Content>
        <MetokenInteractionModal
          onClose={() => setShowModal(false)}
          open={showModal}
          text={modalMessage}
          txUrl={transactionUrl}
        />
      </MainLayout>
    </>
  );
};

export default CreateToken;
