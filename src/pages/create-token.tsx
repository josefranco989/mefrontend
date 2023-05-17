import { useMemo, useState, useEffect } from "react";
import Button from "components/Button";
import CustomInput from "components/Input/CustomInput";
import MainLayout from "components/Layouts/MainLayout";
import {
  Banner,
  Container,
  Divider,
  Flex,
  Form,
  Heading,
  Info,
  InfoHeading,
  InfoParagraph,
  Inputs,
  Section,
} from "components/UI/CreateToken/styles";
import { useAuth } from "contexts/Auth";
import { formatCurrency, formatNumber, getRandomAvatar, getRandomIpfsBanner } from "utils/utils";
import { utils } from "ethers";
import { useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { HubDetails } from "web3/types";
import { useWallet } from "hooks/useWallet";
import { getHubDetails, getHubDetailsFromServer } from "web3/hub";
import { initializeProfile } from "api/usersApi";
import { createMetoken, getMetoken } from "web3/metoken";
import { useOrbisContext } from "contexts/Orbis";
import { toast } from "react-toastify";
import { getTransactionUrl } from "web3/helpers";
import { getBalance } from "web3/balance";

const CreateToken = (props: any) => {
  const chainId = process.env.NEXT_PUBLIC_CHAIN_ID || 5;
  const { orbisProfile } = useAuth();
  // FIXME
  const { isConnected, isConnecting, connect, updateOrbisPorifle } = useOrbisContext();
  // const { isConnecting, connect, updateCeramicPorifle } = useCeramicContext();

  const { address, provider, ensName, signer } = useWallet();

  // Check if user is connected
  // const isConnected = orbisProfile != undefined ? true : false;

  console.log("OrbisProfile: ", orbisProfile);
  console.log(address, provider, signer);

  const xs = useMediaQuery(`(min-width: ${breakpoints.xs}px)`);

  const [depositAmount, setDepositAmount] = useState("");
  const [email, setEmail] = useState("");
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [username, setUsername] = useState("");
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
      console.log("HUB", hubDetails);
      // TODO: Add functionality for token dropdown menu
      const res = await getBalance(provider, process.env.NEXT_PUBLIC_DAI_CONTRACT, address);
      console.log("DAI BALANCE: ", res);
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

  const disabled = useMemo(() => {
    if (creating || !username || !tokenName || !tokenSymbol) return true;
    // if (depositAmount === '0' || balance === 0) return true;
    const parsedAmount =
      depositAmount === "" ? utils.parseEther("0") : utils.parseEther(depositAmount);
    const parsedBalance = utils.parseEther(balance.toString());
    if (parsedAmount.gt(parsedBalance)) return true;
    return false;
  }, [balance, creating, depositAmount, username, tokenName, tokenSymbol]);

  const handleComplete = async () => {
    console.log("Creating New MeToken ->");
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
    )
      return;

    const defaultPayload = {
      address: "",
      email: "",
      name: "",
      ens: "",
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
    };

    const randomBanner = getRandomIpfsBanner();
    const randomAvatar = await getRandomAvatar(address);

    // if (depositAmount !== '' && depositAmount !== '0') {
    //   setModalMessage('Approving DAI');
    //   try {
    //     const hasApproved = await hasApprovedDaiAllowance(provider, address);
    //     if (!hasApproved) {
    //       const tx = await onApprove(
    //         provider,
    //         REACT_APP_DAI_CONTRACT,
    //         REACT_APP_VAULT_CONTRACT,
    //       );
    //       await tx.wait();
    //     }
    //   } catch (error) {
    //     // eslint-disable-next-line no-console
    //     console.log('Error: ', error);
    //     toast.error('Error occurred when approving DAI.');
    //     setCreating(false);
    //     setShowModal(false);
    //     setModalMessage('');
    //     setTransactionUrl('');
    //     return;
    //   }
    // }

    setModalMessage("Creating your meToken");
    const cleansedDepositAmount = depositAmount === "" ? "0" : depositAmount;

    try {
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

      console.log("1) Created METOKEN: ", tx);

      if (!tx) {
        setShowModal(false);
        setCreating(false);
        setModalMessage("");
        toast.error("Transaction failed.");
        return;
      }

      const transactionUrl = getTransactionUrl(+chainId, tx.hash);
      setTransactionUrl(transactionUrl);

      if (devconCode === "") await tx.wait();

      toast.success("meToken created!");
      setModalMessage("Updating your meToken profile");

      // FIXME: Add Mixpanel

      const metoken = await getMetoken(address);
      console.log("METOKEN: ", metoken);

      const payload = {
        ...defaultPayload,
        address: address,
        email,
        name: username,
        ens: ensName,
        image: {
          original: {
            height: 100,
            width: 100,
            src: "https://ipfs.io/ipfs/QmZy2oBrB567os4pTrdQPbT8Sethsdk54nBWgLqvdYSXdg",
            mimeType: "image/png",
          },
        },
        background: {
          original: {
            ...randomBanner,
          },
        },
        metoken: {
          address: metoken?.address,
          name: tokenName,
          symbol: tokenSymbol,
        },
      };

      console.log("PAYLOAD: ", payload);

      const serverResponse = await initializeProfile(payload);

      console.log("SERVER RESPONSE: ", serverResponse);

      console.log(tx);
    } catch (e) {
      console.log("Error on: ", e);
    }
  };

  return (
    <MainLayout>
      <Container>
        <Heading>{"Issue your own meToken"}</Heading>
        <Banner style={{ backgroundImage: `url(/images/newmetoken/create-metoken-banner.png)` }} />

        {!isConnected && (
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
        )}

        {isConnected && (
          <Form onSubmit={() => console.log("Submitting")}>
            <Section>
              <Info>
                <InfoHeading>{"meToken basics"}</InfoHeading>
                <InfoParagraph>
                  {"The only decisions you have to make is what you want to name your meToken!"}
                </InfoParagraph>
              </Info>
              <Inputs>
                <CustomInput
                  // disabled={creating}
                  name={"username"}
                  label={"Username"}
                  onChange={handleInputChange}
                  style={{ width: "100%" }}
                  subText={"This is your Ceramic username"}
                  value={username}
                />
                <CustomInput
                  // disabled={creating}
                  name={"email"}
                  label={"Email"}
                  onChange={handleInputChange}
                  optional
                  style={{ marginTop: "24px", width: "100%" }}
                  subText={"We will use your email for notifications"}
                  type={"email"}
                  value={email}
                />
                <CustomInput
                  // disabled={creating}
                  name={"metoken-name"}
                  label={"meToken name"}
                  onChange={handleInputChange}
                  style={{ marginTop: "24px", width: "100%" }}
                  subText={"For example, “Joe Smith’s meToken”"}
                  value={tokenName}
                />
                <CustomInput
                  // disabled={creating}
                  name={"metoken-symbol"}
                  label={"meToken symbol"}
                  onChange={handleInputChange}
                  prependedLabel="$"
                  style={{ marginTop: "24px", width: "100%" }}
                  subText={"For example, “SMITH” (up to 5 letters)"}
                  value={tokenSymbol}
                />
              </Inputs>
            </Section>

            <Divider />

            <Section>
              <Info>
                <InfoHeading>{"Initial investment"}</InfoHeading>
                <InfoParagraph>
                  meTokens are minted and burned along a bonding curve. If you decide to make an
                  initial investment, you will be the first to mint and own your meToken. The more
                  of your meTokens that are minted, the greater the price increases. You can always
                  get any amount of your initial investment back simply by burning your meTokens.
                </InfoParagraph>
              </Info>
              <Inputs>
                <CustomInput
                  // balance={formatNumber(balance)}
                  // disabled={creating}
                  name={"amount"}
                  label={"Amount"}
                  onChange={handleInputChange}
                  onMax={() => setDepositAmount(balance.toString())}
                  optional
                  style={{ width: "100%" }}
                  type={"text"}
                  value={depositAmount}
                />
              </Inputs>
            </Section>

            <Divider />

            <Section>
              <Info>
                <InfoHeading>{"Secret code"}</InfoHeading>
                <InfoParagraph>
                  Enter your secret code to get your meToken created for free - we&apos;ll pay for
                  your gas! (please note: you may still need to pay to approve DAI if you make an
                  initial investment)
                </InfoParagraph>
              </Info>
              <Inputs>
                <CustomInput
                  // disabled={creating}
                  name={"devcon-code"}
                  label={"Code"}
                  onChange={handleInputChange}
                  optional
                  style={{ width: "100%" }}
                  type={"text"}
                  value={devconCode}
                />
              </Inputs>
            </Section>

            <Divider />

            <Flex>
              <Button
                onClick={handleComplete}
                disabled={disabled}
                style={{
                  display: "block",
                  padding: "16px 25px",
                  width: xs ? "fit-content" : "100%",
                }}
              >
                {"Confirm and issue"}
              </Button>
            </Flex>
          </Form>
        )}
      </Container>
    </MainLayout>
  );
};

export default CreateToken;
