import { getPublicProfile } from "api/users";
import Button from "components/Button";
import CustomInput from "components/Input/CustomInput";
import TokenInput from "components/Input/TokenInput";
import closeIcon from "components/Modal/images/exit.svg";
import { useWallet } from "hooks/useWallet";
import { BigNumber, utils } from "ethers";
// import { useDebounce } from "hooks/useDebounce";
import { Box, IconButton, Tooltip, Typography, useMediaQuery } from "@mui/material";
import openInNew from "images/openInNew.svg";
import { useEffect, useMemo, useState } from "react";
// import { createUseStyles, useTheme } from "react-jss";
// import Spinner from 'components/Spinner';
// import { MeTokensTheme } from "theme";
import { SelfIdProfile } from "utils/selfId";
import { formatCurrency, formatNumber, parseCurrencyAsBigNumber } from "utilities/helpers";
// import { Breakpoints, formatCurrency, formatNumber, parseCurrencyAsBigNumber } from "utils/utils";
import { getHubDetails } from "web3/hub";
// import { calculateAssetsReturned } from "web3/metoken";

import { Modal } from "components/Modal";
import { breakpoints } from "styles/theme";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import { useDebounce } from "hooks/useDebounce";
import theme from "styles/theme/theme";

import * as Styled from "./styles";
import { CloseOutlined, InfoOutlined } from "@mui/icons-material";
import { IOrbisProfile } from "utilities/types";

const { REACT_APP_DIAMOND_CONTRACT } = process.env;

type ISendFundsModal = {
  amount: string;
  balance: string;
  balanceLocked?: string;
  description: string;
  hubId: number;
  onClose: () => void;
  onFinish: () => void;
  open: boolean;
  ownerAddress?: string;
  ownerImage?: string;
  ownerName?: string;
  pooled?: string;
  sending: boolean;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  success: boolean;
  supply?: string;
  tokenAddress: string;
  tokenSymbol: string;
};

export function SendFundsModal({
  amount,
  balance,
  description,
  hubId,
  onClose,
  onFinish,
  open,
  ownerAddress,
  ownerImage,
  ownerName,
  pooled,
  sending,
  setAmount,
  setDescription,
  success,
  supply,
  tokenAddress,
  tokenSymbol,
}: ISendFundsModal): JSX.Element {
  const { address, provider } = useWallet();
  //   const styles = useStyles();
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);
  const debouncedAmount = useDebounce(amount, 500);

  const [bonus, setBonus] = useState<BigNumber>(BigNumber.from("0"));
  const [spendValue, setSpendValue] = useState<BigNumber>(BigNumber.from("0"));
  const [tokenValue, setTokenValue] = useState<BigNumber>(BigNumber.from("0"));
  const [ownerProfile, setOwnerProfile] = useState<IOrbisProfile>();

  const { calculateAssetsReturned } = useFoundryContract();

  useEffect(() => {
    if (!ownerAddress) return;
    (async () => {
      const ownerSelfIdProfie = await getPublicProfile(ownerAddress);
      setOwnerProfile(ownerSelfIdProfie);
    })();
  }, [ownerAddress]);

  useEffect(() => {
    (async () => {
      if (
        !(
          ownerAddress &&
          pooled &&
          provider &&
          REACT_APP_DIAMOND_CONTRACT &&
          supply &&
          tokenAddress &&
          address
        )
      )
        return;
      if (!debouncedAmount) {
        setTokenValue(BigNumber.from("0"));
        setBonus(BigNumber.from("0"));
        setSpendValue(BigNumber.from("0"));
      } else {
        try {
          const parsedAmt = parseCurrencyAsBigNumber(debouncedAmount, tokenSymbol);

          // * Calculating sell rate, address provided is of signed in user's.
          const sellRate = await calculateAssetsReturned(tokenAddress, parsedAmt, address);

          // * Took refund ratio from an getHubDetails function in web3/hub.ts
          const hubDetails = await getHubDetails(provider);
          if (hubDetails) {
            // TODO refundRatio from hubDetails is off by some decimal places, needs to be corrected
            // const { refundRatio } = hubDetails;
          }
          // * Setting refundRatio to 80%
          const tempRefundRatio = BigNumber.from("80");

          // * Token value by dividing sell rate by refund ratio
          const tokVal = sellRate.div(tempRefundRatio).mul(BigNumber.from("100"));

          // * Calculating sell rate, address provided is of metoken owner's.
          const spendRate = await calculateAssetsReturned(tokenAddress, parsedAmt, ownerAddress);

          // * Bonus value by subtracting token value from spend rate.
          const bonusVal = spendRate.sub(tokVal);

          setTokenValue(tokVal);
          setBonus(bonusVal);
          setSpendValue(spendRate);
        } catch (err) {
          // eslint-disable-next-line no-console
          console.error(err);
        }
      }
    })();
  }, [
    debouncedAmount,
    hubId,
    pooled,
    provider,
    address,
    tokenAddress,
    ownerAddress,
    supply,
    tokenSymbol,
  ]);

  useEffect(() => {
    setAmount("");
    setDescription("");
    // eslint-disable-next-line
  }, [open]);

  const insufficientFunds = useMemo(() => {
    if (!amount) return false;
    const parsedBalance = utils.parseUnits(balance, 18);
    const parsedAmount = utils.parseUnits(amount, 18);
    if (parsedAmount.gt(parsedBalance)) {
      return true;
    }
    return false;
  }, [amount, balance]);

  const isDisabled = useMemo(() => {
    return !amount || insufficientFunds || sending;
  }, [amount, insufficientFunds, sending]);

  return (
    <Modal
      onClose={onClose}
      open={open}
      style={{
        borderRadius: sm ? "12px" : "0px",
        height: sm ? "auto" : "100vh",
        width: sm ? "512px" : "100vw",
      }}
    >
      <Styled.Header>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <Typography
            variant="ui_text5"
            color={theme.palette.glass900}
            style={{ marginBottom: "4px" }}
          >
            {`Send ${tokenSymbol} to ${ownerProfile?.username}`}
          </Typography>
          <Typography
            variant="p_sm"
            color={theme.palette.glass400}
            style={{ marginInline: "auto" }}
          >
            {`Do you need to pay ${ownerProfile?.username} for some goods or services? Pay
            them in their meToken!`}
          </Typography>
        </Box>
        <IconButton onClick={onClose}>
          <CloseOutlined />
        </IconButton>
      </Styled.Header>
      <Styled.Body>
        <Styled.Divider style={{ marginBottom: "24px" }} />
        {success ? (
          <>
            <Typography variant="p_text2" color={theme.palette.glass900}>
              Success
            </Typography>
            <Typography variant="p_base" color={theme.palette.glass600}>
              {`You’ve sent ${amount} ${tokenSymbol} to ${ownerName}`}
            </Typography>
            <Button onClick={onClose} style={{ marginTop: sm ? "48px" : "auto", width: "100%" }}>
              Done
            </Button>
          </>
        ) : (
          <>
            {insufficientFunds && (
              <Typography
                variant="ui_sm"
                color={theme.palette.red400}
                style={{ marginBottom: "12px" }}
              >
                {address ? "Insufficient funds" : "Login with your wallet"}
              </Typography>
            )}
            <TokenInput
              address={ownerAddress || ""}
              balance={balance}
              inputStyle={{
                background: theme.palette.glass100,
                width: sm ? "200px" : "100px",
              }}
              isCollateral={false}
              onChange={e => setAmount(e.target.value)}
              onMax={() => setAmount(balance.toString())}
              style={{
                background: theme.palette.glass100,
                borderRadius: "12px",
              }}
              symbol={tokenSymbol}
              tokenImage={ownerImage || ""}
              value={amount}
            />
            <Styled.Divider style={{ marginBlock: "24px" }} />
            <div>
              <Styled.FlexDiv>
                <Styled.KeyContainer>
                  <Typography variant="ui_sm" color={theme.palette.glass900}>
                    meToken value
                  </Typography>
                  <Tooltip title="Value of meTokens you are sending without any bonus">
                    <IconButton>
                      <InfoOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Styled.KeyContainer>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "cetner" }}>
                  <Typography variant="ui_text6" color={theme.palette.glass900}>
                    $ {formatNumber(formatCurrency(tokenValue.toString(), tokenSymbol))}
                  </Typography>
                </div>
              </Styled.FlexDiv>
              {bonus.div(BigNumber.from("100")).gt(BigNumber.from("1")) && (
                <>
                  <Styled.FlexDiv>
                    <Styled.KeyContainer>
                      <Typography variant="ui_sm" color={theme.palette.glass900}>
                        Bonus
                      </Typography>
                      <Tooltip title="Additional bonus for sending meTokens to creator; uses platform fees">
                        <IconButton>
                          <InfoOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Styled.KeyContainer>
                    <div
                      style={{ display: "flex", alignItems: "center", justifyContent: "cetner" }}
                    >
                      <Typography variant="ui_text6" color={theme.palette.green400}>
                        + ${formatNumber(formatCurrency(bonus.toString(), tokenSymbol))}
                      </Typography>
                    </div>
                  </Styled.FlexDiv>
                  <Styled.FlexDiv>
                    <Styled.KeyContainer>
                      <Typography variant="ui_text6" color={theme.palette.glass900}>
                        Total value
                      </Typography>
                      <Tooltip title="Value of meTokens you are sending including the bonus">
                        <IconButton>
                          <InfoOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Styled.KeyContainer>
                    <div
                      style={{ display: "flex", alignItems: "center", justifyContent: "cetner" }}
                    >
                      <Typography variant="ui_text6" color={theme.palette.green400}>
                        $ {formatNumber(formatCurrency(spendValue.toString(), tokenSymbol))}
                      </Typography>
                    </div>
                  </Styled.FlexDiv>
                  <Styled.InfoLink
                    href="https://metokens.readthedocs.io/en/latest/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <div>Learn more about discounts and bonuses</div>
                    <img alt="Open in new" src={openInNew} />
                  </Styled.InfoLink>
                </>
              )}
            </div>
            <Styled.Divider style={{ marginBlock: "24px" }} />
            <CustomInput
              name="description"
              label="Private memo"
              onChange={e => setDescription(e.target.value)}
              optional
              placeholder={""}
              rows={3}
              textArea
              value={description}
            />
            <Styled.Divider style={{ marginBlock: "24px" }} />
            <Button
              onClick={onFinish}
              disabled={isDisabled || sending}
              style={{
                marginTop: "auto",
                width: "100%",
                fontSize: "16px",
                color: "#FFF",
              }}
            >
              {sending ? "Sending..." : `Send ${amount} $${tokenSymbol}`}
            </Button>
          </>
        )}
      </Styled.Body>
    </Modal>
  );
}
