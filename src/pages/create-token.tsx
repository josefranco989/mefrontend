import { useState } from "react";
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

const CreateToken = () => {
  const isConnected = true;

  const [depositAmount, setDepositAmount] = useState("");
  const [email, setEmail] = useState("");
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [username, setUsername] = useState("");
  const [devconCode, setDevconCode] = useState("");
  const [balance, setBalance] = useState(0);
  const [creating, setCreating] = useState(false);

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
              <Inputs>A</Inputs>
            </Section>
          </Form>
        )}

        {isConnected && (
          <Form>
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
                  // onChange={hanldeInputChange}
                  style={{ width: "100%" }}
                  subText={"This is your Ceramic username"}
                  // value={username}
                  value={""}
                />
                <CustomInput
                  // disabled={creating}
                  name={"email"}
                  label={"Email"}
                  // onChange={hanldeInputChange}
                  optional
                  style={{ marginTop: "24px", width: "100%" }}
                  subText={"We will use your email for notifications"}
                  type={"email"}
                  // value={email}
                  value={""}
                />
                <CustomInput
                  // disabled={creating}
                  name={"metoken-name"}
                  label={"meToken name"}
                  // onChange={hanldeInputChange}
                  style={{ marginTop: "24px", width: "100%" }}
                  subText={"For example, “Joe Smith’s meToken”"}
                  // value={tokenName}
                  value={""}
                />
                <CustomInput
                  // disabled={creating}
                  name={"metoken-symbol"}
                  label={"meToken symbol"}
                  // onChange={hanldeInputChange}
                  prependedLabel="$"
                  style={{ marginTop: "24px", width: "100%" }}
                  subText={"For example, “SMITH” (up to 5 letters)"}
                  // value={tokenSymbol}
                  value={""}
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
                  // onChange={hanldeInputChange}
                  // onMax={() => setDepositAmount(balance.toString())}
                  optional
                  style={{ width: "100%" }}
                  type={"text"}
                  // value={depositAmount}
                  value={""}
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
                  // onChange={hanldeInputChange}
                  optional
                  style={{ width: "100%" }}
                  type={"text"}
                  // value={devconCode}
                  value={""}
                />
              </Inputs>
            </Section>

            <Divider />

            <Flex>
              <Button>AA</Button>
            </Flex>
          </Form>
        )}
      </Container>
    </MainLayout>
  );
};

export default CreateToken;
