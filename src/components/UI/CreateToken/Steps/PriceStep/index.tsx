import { ChangeEvent, useMemo, Dispatch, FC, SetStateAction, useState } from "react";
import { Typography, useMediaQuery } from "@mui/material";
import {
  ProfileWrapper,
  ProfileDescription,
  ProfileHeading,
  Separator,
  InputContainer,
  ButtonWrapper,
  PricingModelContainer,
} from "./styles";
import { breakpoints } from "styles/theme";
import PictureInput from "components/Input/PictureInput";
import CustomInput from "components/Input/CustomInput";
import Button from "components/Button";
import { useAuth } from "contexts/Auth";
import { IProfileInput } from "./types";
import theme from "styles/theme/theme";
// Accordion
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface PriceStepInput {
  setStep: Dispatch<SetStateAction<number>>;
}

const PriceStep = ({ setStep }: PriceStepInput) => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  const [isAdvancedMode, setIsAdvancedMode] = useState(false);

  return (
    <ProfileWrapper>
      {!isMobile && <ProfileHeading>Price</ProfileHeading>}
      <ProfileDescription>
        The price and supply of your meToken increase each time someone buys it. Your pricing model
        determines the rate at which both increase.{" "}
      </ProfileDescription>
      <Separator />
      <InputContainer>
        <ButtonWrapper>
          <Button
            onClick={() => setIsAdvancedMode(false)}
            style={{
              backgroundColor: isAdvancedMode ? theme.palette.glass0 : theme.palette.glass100,
              color: theme.palette.glass900,
              borderRadius: "8px",
              borderColor: theme.palette.glass100,
            }}
          >
            {"Simple Mode"}
          </Button>

          <Button
            onClick={() => setIsAdvancedMode(true)}
            style={{
              backgroundColor: isAdvancedMode ? theme.palette.glass100 : theme.palette.glass0,
              color: theme.palette.glass900,
              borderRadius: "8px",
              borderColor: theme.palette.glass100,
            }}
          >
            {"Advanced Mode"}
          </Button>
        </ButtonWrapper>

        <Separator />

        {isAdvancedMode ? (
          <>
            <Typography variant="ui_text6">Coming soon...</Typography>

            <Typography variant="p_sm" color="glass400">
              You will soon be able to create your own pricing model and choose from popular models
              created by the meTokens community DAO.
              <br />
            </Typography>
            <Typography variant="p_sm" color="glass400">
              You will also be able to add DeFi-boosts to your pricing model to achieve additional
              yield from sources, such as ETH staking and lending protocols.
              <br />
            </Typography>
            <Typography variant="p_sm" color="glass400">
              Don’t worry. You can always migrate to these more advanced models later after they are
              released. <br />
              <br />
            </Typography>
          </>
        ) : (
          <>
            <Typography variant="ui_text6">Your pricing model</Typography>

            <Accordion sx={{ boxShadow: "none", borderTop: 0, position: "unset" }}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                sx={{ borderRadius: 0, boxShadow: "none" }}
              >
                <PricingModelContainer>
                  <img src="/images/newmetoken/pricing-model.png" style={{ marginRight: "1em" }} />
                  <Typography variant="ui_text5" color="green">
                    Most Popular
                  </Typography>
                </PricingModelContainer>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="ui_sm" color="glass400">
                  All meTokens are collateralized by an existing token, such as DAI. This ensures
                  your meToken always has value. Buyers deposit collateral to mint your meToken
                  (blue line). And sellers burn your meToken to receive partial collateral refunds
                  (red line).
                  <br />
                </Typography>

                <Typography variant="ui_sm" color="glass400">
                  When speculators sell your meToken, they incur a seller fee (blue line minus red
                  line). The seller fee is distributed to remaining token holders. This increases
                  the collateral backing their holdings and ensures your meToken is pump-n-dump
                  resistant.
                  <br />
                </Typography>

                <Typography variant="p_sm" color="glass400">
                  When you earn your meToken from your supporters, you unlock the total underlying
                  collateral proportionate to the number of meTokens you burn.
                  <br />
                </Typography>

                <Typography variant="ui_xs">
                  <br />
                  Price / per token ($)
                </Typography>

                <img
                  src="/images/newmetoken/pricing-model-chart.png"
                  style={{ marginTop: ".4em" }}
                />
              </AccordionDetails>
            </Accordion>
          </>
        )}

        <Separator />
        <ButtonWrapper>
          <Button style={{ backgroundColor: "white", color: "black" }} onClick={() => setStep(2)}>
            <img src="/images/icons/back.png" width={"20"} />
          </Button>
          <Button onClick={() => setStep(4)}>Next</Button>
        </ButtonWrapper>
      </InputContainer>
    </ProfileWrapper>
  );
};

export default PriceStep;
