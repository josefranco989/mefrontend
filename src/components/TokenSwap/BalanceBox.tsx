import React, { useEffect, useState } from "react";
import * as Styled from "./styles";
import theme from "styles/theme/theme";
import { IconButton, Skeleton, Tooltip, Typography } from "@mui/material";
import { InfoOutlined } from "@mui/icons-material";
import { calculateAssetsReturned, formatCurrency, formatNumber } from "utilities/helpers";
import { getBalance } from "web3/balance";
import { useWallet } from "hooks/useWallet";
import { BigNumber } from "ethers";
import { useBalances } from "hooks/contracts/useBalances";
import { IOrbisProfile } from "utilities/types";

const BalanceBox = ({
  metoken,
  isOwner,
  profile,
}: {
  metoken: any;
  isOwner: any;
  profile: IOrbisProfile | null;
}) => {
  const { provider, address } = useWallet();
  const [isLoading, setIsLoading] = useState(false);
  const [balance, setBalance] = useState("0.0");
  const [spendableHoldings, setSpendingHoldings] = useState("0");
  const [sellableHoldings, setSellableHoldings] = useState("0");

  const { daiBalance, meTokenBalance } = useBalances(metoken.address);

  useEffect(() => {
    console.log(metoken, profile);
    const fetchBalance = async () => {
      if (address) {
        setIsLoading(true);
        const newBalance = await getBalance(provider, metoken.address, address);
        const formattedBalance = formatNumber(
          formatCurrency(newBalance.toString(), metoken.symbol),
        );

        setBalance(formattedBalance);

        const sellableHoldingsUSD = await calculateAssetsReturned(
          metoken.address,
          BigNumber.from(newBalance),
          address,
        );
        const spendableHoldingsUSD = await calculateAssetsReturned(
          metoken.address,
          BigNumber.from(newBalance),
          metoken.ownerAddress,
        );

        setSellableHoldings(
          formatNumber(formatCurrency(sellableHoldingsUSD.toString(), metoken.symbol)),
        );
        setSpendingHoldings(
          formatNumber(formatCurrency(spendableHoldingsUSD.toString(), metoken.symbol)),
        );
        setIsLoading(false);
      }
    };
    fetchBalance();
  }, [metoken, daiBalance, meTokenBalance]);
  return (
    <>
      <Styled.TokenSwapContainer>
        <Styled.Stat>
          <Styled.StatLeft>
            <Typography
              variant="ui_sm"
              color={theme.palette.glass600}
              style={{ lineHeight: "25px" }}
            >
              {"Wallet balance"}
            </Typography>

            <Tooltip title={`The amount of ${metoken.symbol} you currently hold in your wallet`}>
              <IconButton sx={{ p: "0", ml: "6px" }}>
                <InfoOutlined style={{ fontSize: ".7em" }} />
              </IconButton>
            </Tooltip>
          </Styled.StatLeft>
          <Typography variant="ui_sm" color={theme.palette.glass900}>
            {isLoading ? (
              <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
            ) : (
              <>
                {balance} &nbsp;{metoken.symbol}
              </>
            )}
          </Typography>
        </Styled.Stat>

        {!isOwner && (
          <>
            <Styled.Stat>
              <Styled.StatLeft>
                <Typography
                  variant="ui_sm"
                  color={theme.palette.glass400}
                  style={{ lineHeight: "25px" }}
                >
                  Your {metoken.symbol} spend value
                </Typography>
                <Tooltip
                  title={
                    <>
                      The amount of DAI that {profile?.username} will receive if you send them all
                      the {metoken.symbol} in your wallet
                    </>
                  }
                >
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined style={{ fontSize: ".7em", color: theme.palette.glass400 }} />
                  </IconButton>
                </Tooltip>
              </Styled.StatLeft>
              <Typography variant="ui_sm" color={theme.palette.glass400}>
                {isLoading ? (
                  <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
                ) : (
                  <>${spendableHoldings}</>
                )}
              </Typography>
            </Styled.Stat>

            <Styled.Stat>
              <Styled.StatLeft>
                <Typography
                  variant="ui_sm"
                  color={theme.palette.glass400}
                  style={{ lineHeight: "25px" }}
                >
                  Your {metoken.symbol} sell value
                </Typography>
                <Tooltip
                  title={
                    <>
                      The amount of DAI that you will receive if you sell all the {metoken.symbol}{" "}
                      in your wallet. <br />
                      <br /> * Note: you will receive 20% less DAI by selling all the{" "}
                      {metoken.symbol} in your wallet than if you choose to spend it with{" "}
                      {profile?.username}.
                    </>
                  }
                >
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined style={{ fontSize: ".7em", color: theme.palette.glass400 }} />
                  </IconButton>
                </Tooltip>
              </Styled.StatLeft>
              <Typography variant="ui_sm" color={theme.palette.glass400}>
                {isLoading ? (
                  <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
                ) : (
                  <>${sellableHoldings}</>
                )}
              </Typography>
            </Styled.Stat>
          </>
        )}

        {isOwner && (
          <>
            <Styled.Stat>
              <Styled.StatLeft>
                <Typography
                  variant="ui_sm"
                  color={theme.palette.glass400}
                  style={{ lineHeight: "25px" }}
                >
                  Your {metoken.symbol} claim value
                </Typography>
                <Tooltip
                  title={
                    <>
                      The amount of DAI you can redeem in exchange for the {metoken.symbol} in your
                      wallet
                    </>
                  }
                >
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined style={{ fontSize: ".7em", color: theme.palette.glass400 }} />
                  </IconButton>
                </Tooltip>
              </Styled.StatLeft>
              <Typography variant="ui_sm" color={theme.palette.glass400}>
                {isLoading ? (
                  <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
                ) : (
                  <>${sellableHoldings}</>
                )}
              </Typography>
            </Styled.Stat>
          </>
        )}
      </Styled.TokenSwapContainer>
    </>
  );
};

export default BalanceBox;
