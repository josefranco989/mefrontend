import React from "react";
import theme from "styles/theme/theme";
import { IconButton, Skeleton, Tooltip, Typography } from "@mui/material";
import { InfoOutlined } from "@mui/icons-material";
import { formatCurrency, formatNumber } from "utilities/helpers";
import { IOrbisProfile } from "utilities/types";
import { IMetokenDetails } from "utilities/types/metoken";
import { BigNumber } from "ethers";
import { useHoldingsState } from "hooks/contracts/useHoldings";
import * as Styled from "./styles";

interface BalanceBoxProps {
  metoken: IMetokenDetails;
  isOwner: boolean;
  profile: IOrbisProfile | null;
  meTokenBalance: BigNumber;
}

const BalanceBox = ({ metoken, isOwner, profile, meTokenBalance }: BalanceBoxProps) => {
  const { sellableHoldings, spendableHoldings, loading } = useHoldingsState(
    metoken.address,
    metoken.ownerAddress,
    meTokenBalance,
  );

  console.log({ sellableHoldings, spendableHoldings });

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
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
            ) : (
              <>
                {formatNumber(formatCurrency(meTokenBalance.toString(), metoken.symbol))} &nbsp;
                {metoken.symbol}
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
                {loading ? (
                  <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
                ) : (
                  <>${formatNumber(formatCurrency(spendableHoldings.toString(), metoken.symbol))}</>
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
                {loading ? (
                  <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
                ) : (
                  <>${formatNumber(formatCurrency(sellableHoldings.toString(), metoken.symbol))}</>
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
                {loading ? (
                  <Skeleton variant="text" sx={{ fontSize: "14px" }} width={40} />
                ) : (
                  <>${formatNumber(formatCurrency(sellableHoldings.toString(), metoken.symbol))}</>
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
