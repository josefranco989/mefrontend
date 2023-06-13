// import TokenInput from "components/Input/TokenInput";
// No SSR
import dynamic from "next/dynamic";
import { FC, useEffect, useMemo, useState } from "react";
import { BigNumber, utils } from "ethers";
import { useWallet } from "hooks/useWallet";
import { useMetokenContract } from "hooks/contracts/useMetokenContract";
import { ADDRESS_ZERO } from "web3/constants";
import { IMetokenConfig, IMetokenDetails } from "utilities/types/metoken";
import { toast } from "react-toastify";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import { createBuyTransaction, createSellTransaction } from "api/transactions";
import { completeTransaction } from "api/transactions";
import {
  calculateRequiredCollateral,
  formatCurrency,
  formatNumber,
  parseCurrencyAsBigNumber,
  parseIpfsImage,
} from "utilities/helpers";
import { useAuth } from "contexts/Auth";
import Button from "components/Button";
import { WalletConnectButton } from "components/WalletButton";
import { ShouldRender } from "components/ShoulRender";
import { IconButton, Tooltip, Typography } from "@mui/material";
import { ArrowForward, InfoOutlined } from "@mui/icons-material";
import SwapVertOutlinedIcon from "@mui/icons-material/SwapVertOutlined";
import daiLog from "@public/images/logos/dai.png";
import theme from "styles/theme/theme";
import { useRouter } from "next/router";
import { InteractionModal } from "components/InteractionModal";
import { getTransactionUrl } from "web3/helpers";
import * as Styled from "./styles";

const DAI_CONTRACT = process.env.NEXT_PUBLIC_DAI_CONTRACT || ADDRESS_ZERO;
const VAULT_CONTRACT = process.env.NEXT_PUBLIC_VAULT_CONTRACT || ADDRESS_ZERO;
const CHAIN_ID = process.env.CHAIN_ID || 5;

// Dinamic Components (with no SSR)
const TokenInput = dynamic(() => import("../../components/Input/TokenInput"), {
  ssr: false,
});

interface TokenSwapProps {
  metoken: IMetokenDetails;
}

interface ISwappingToken extends Omit<IMetokenConfig, "name"> {
  image: string;
}

const liquidTokens: ISwappingToken[] = [
  {
    address: DAI_CONTRACT,
    image: daiLog.src,
    symbol: "DAI",
  },
];

export const TokenSwap: FC<TokenSwapProps> = ({ metoken }) => {
  const [sourceBalance, setSourceBalance] = useState(BigNumber.from("0"));
  const [targetBalance, setTargetBalance] = useState(BigNumber.from("0"));
  const [sourceInput, setSourceInput] = useState("0");
  const [targetInput, setTargetInput] = useState("0");
  const [spendableHoldings, setSpendingHoldings] = useState("0");
  const [sellableHoldings, setSellableHoldings] = useState("0");
  const [modalMessage, setModalMessage] = useState("");
  const [swapped, setSwapped] = useState(false);
  const [transactionUrl, setTransactionUrl] = useState("");
  const [hasApprovedDai, setHasApprovedDai] = useState(false);

  const { isConnected } = useAuth();
  const { address, provider } = useWallet();
  const daiContract = useMetokenContract(DAI_CONTRACT);
  const metokenContract = useMetokenContract(metoken.address);
  const { calculateMeTokensMinted, calculateAssetsReturned, mint, burn } = useFoundryContract();

  const [sourceToken, setSourceToken] = useState<ISwappingToken>(liquidTokens[0]);
  const [targetToken, setTargetToken] = useState<ISwappingToken>({
    address: metoken.address,
    image: metoken.image || "",
    symbol: metoken.symbol,
  });

  const isSourceDai = sourceToken.symbol === "DAI";

  const { pathname } = useRouter();

  useEffect(() => {
    setSourceToken(liquidTokens[0]);
    setTargetToken({
      address: metoken.address,
      image: metoken.image || "",
      symbol: metoken.symbol,
    });
  }, [pathname, metoken]);

  useEffect(() => {
    if (!provider || !address) return;
    if (!isConnected) return;
    (async () => {
      const [daiAllowance, daiBalance, metokenBalance] = await Promise.all([
        daiContract.allowance(address, VAULT_CONTRACT),
        daiContract.balanceOf(address),
        metokenContract.balanceOf(address),
      ]);
      const hasApproved = daiAllowance !== "0";
      setHasApprovedDai(hasApproved);
      setSourceBalance(daiBalance);
      setTargetBalance(metokenBalance);
      const sellableHoldingsUSD = await calculateAssetsReturned(
        metoken.address,
        metokenBalance,
        address,
      );
      const spendableHoldingsUSD = await calculateAssetsReturned(
        metoken.address,
        metokenBalance,
        metoken.ownerAddress,
      );
      setSellableHoldings(
        formatNumber(formatCurrency(sellableHoldingsUSD.toString(), metoken.symbol)),
      );
      setSpendingHoldings(
        formatNumber(formatCurrency(spendableHoldingsUSD.toString(), metoken.symbol)),
      );
      const swappingToken: ISwappingToken = {
        address: metoken.address,
        image: metoken.image || "",
        symbol: metoken.symbol,
      };
      setTargetToken(swappingToken);
      setSourceToken(liquidTokens[0]);
    })();
  }, [provider, address, isConnected, VAULT_CONTRACT]);

  const handleBuy = async () => {
    if (!(address && provider)) return;
    // Approve DAI allowance if not already
    try {
      if (!hasApprovedDai) {
        setModalMessage("Approving DAI");
        await daiContract.approve(VAULT_CONTRACT);
      }
    } catch (error) {
      setModalMessage("");
      toast.error("Error approving DAI");
    }
    // Mint metokens
    try {
      setModalMessage("Minting meTokens");
      const tx = await mint(metoken.address, sourceInput, address);
      if (!tx) {
        toast.error("Mint transaction failed");
        return;
      }
      setTransactionUrl(getTransactionUrl(Number(CHAIN_ID), tx.hash));
      const dbPendingTx = await createBuyTransaction({
        to: metoken.ownerAddress,
        from: address,
        hash: tx.hash,
      });
      if (!dbPendingTx) console.log("Failed to create db record for transaction");
      const receipt = await tx.wait(2);
      if (receipt && dbPendingTx) {
        const dbCompleteTx = await completeTransaction({ hash: dbPendingTx.hash });
        if (!dbCompleteTx) console.log("Failed to update pending transaction in db");
      }
      // TODO Update global metoken state
      toast.success(`Minted ${sourceInput} ${metoken.symbol}`);
      setSourceInput("0");
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
      toast.error(`Error minting ${metoken.symbol}`);
    } finally {
      setModalMessage("");
      setTransactionUrl("");
    }
  };

  const handleSell = async () => {
    if (!(address && provider)) return;
    // Burn metokens
    try {
      setModalMessage("Burning meTokens");
      const tx = await burn(metoken.address, address, sourceInput);
      if (!tx) {
        toast.error("Burn transaction failed");
        return;
      }
      setTransactionUrl(getTransactionUrl(Number(CHAIN_ID), tx.hash));
      const dbPendingTx = await createSellTransaction({
        to: metoken.ownerAddress,
        from: address,
        hash: tx.hash,
      });
      if (!dbPendingTx) console.log("Failed to create db record for transaction");
      const receipt = await tx.wait(2);
      if (receipt && dbPendingTx) {
        const dbCompleteTx = await completeTransaction({ hash: dbPendingTx.hash });
        if (!dbCompleteTx) console.log("Failed to update pending transaction in db");
      }
      // TODO Update global metoken state
      toast.success(`Burned ${sourceInput} ${metoken.symbol}`);
      setSourceInput("0");
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
      setModalMessage("");
      setTransactionUrl("");
      toast.error(`Error burning ${metoken.symbol}`);
    }
  };

  const handleSourceInput = async (value: string) => {
    setSourceInput(value);
    // Need this extra check whan source is not dai because insufficient balance memo updates late.
    if (!isSourceDai && Number(value) > Number(formattedSourceTokenBalance)) {
      return;
    }
    const res = isSourceDai
      ? await calculateMeTokensMinted(
          metoken.address,
          parseCurrencyAsBigNumber(value, sourceToken.symbol),
        )
      : await calculateAssetsReturned(
          metoken.address,
          parseCurrencyAsBigNumber(value, sourceToken.symbol),
          address || ADDRESS_ZERO,
        );
    const formattedCurrency = formatCurrency(res.toString(), sourceToken.symbol);
    setTargetInput(formattedCurrency !== "0.0" ? formatNumber(formattedCurrency, 4) : "");
  };

  const handleTargetInput = async (value: string) => {
    setTargetInput(value);
    if (isSourceDai) {
      const rate = calculateRequiredCollateral(
        BigNumber.from(metoken.balancePooled),
        BigNumber.from("1"),
        BigNumber.from(metoken.baseY),
        parseCurrencyAsBigNumber(value),
        BigNumber.from(metoken.reserveWeight),
        BigNumber.from(metoken.supply),
      );
      const formattedCurrency = utils.formatEther(rate);
      setSourceInput(formattedCurrency);
      return;
    }
    const res = await calculateMeTokensMinted(
      metoken.address,
      parseCurrencyAsBigNumber(value, targetToken.symbol),
    );
    const formattedCurrency = formatCurrency(res.toString(), targetToken.symbol);
    setSourceInput(formattedCurrency !== "0.0" ? formatNumber(formattedCurrency, 4) : "");
  };

  const handleSwap = async () => {
    setSwapped(!swapped);
    setSourceInput("0");
    setTargetInput("0");
    const swappingToken: ISwappingToken = {
      address: metoken.address,
      image: metoken.image || "",
      symbol: metoken.symbol,
    };
    const [daiBalance, metokenBalance] = await Promise.all([
      daiContract.balanceOf(address || ADDRESS_ZERO),
      metokenContract.balanceOf(address || ADDRESS_ZERO),
    ]);
    if (isSourceDai) {
      setSourceToken(swappingToken);
      setTargetToken(liquidTokens[0]);
      setSourceBalance(metokenBalance);
      setTargetBalance(daiBalance);
    } else {
      setTargetToken(swappingToken);
      setSourceToken(liquidTokens[0]);
      setSourceBalance(daiBalance);
      setTargetBalance(metokenBalance);
    }
  };

  const handleOnMax = () => {
    handleSourceInput(utils.formatEther(sourceBalance));
  };

  const insufficientBalance = useMemo(() => {
    if (!sourceInput) return false;
    const parsedAmount = parseCurrencyAsBigNumber(sourceInput);
    return parsedAmount.gt(sourceBalance);
  }, [sourceInput, sourceBalance, swapped]);

  const formattedSourceTokenBalance = useMemo(() => {
    if (!sourceBalance) return "0";
    return formatCurrency(sourceBalance.toString(), sourceToken.symbol);
  }, [sourceBalance, sourceToken]);

  const formattedTargetTokenBalance = useMemo(() => {
    if (!targetBalance) return "0";
    return formatCurrency(targetBalance.toString(), targetToken.symbol);
  }, [targetBalance, targetToken]);

  const isDisabled = useMemo(() => {
    if (!sourceInput || sourceInput === "0") return true;
    if (insufficientBalance) return true;
    return false;
  }, [sourceInput, insufficientBalance]);

  const isOwner = metoken.ownerAddress?.toLowerCase() === address?.toLowerCase();

  return (
    <Styled.TokenSwapContainer>
      <Styled.InputSection>
        <Styled.SwitchContainer>
          <IconButton onClick={handleSwap}>
            <SwapVertOutlinedIcon />
          </IconButton>
        </Styled.SwitchContainer>
        <TokenInput
          address={sourceToken.address}
          balance={formattedSourceTokenBalance}
          onChange={e => handleSourceInput(e.target.value)}
          onMax={handleOnMax}
          isCollateral={isSourceDai}
          symbol={sourceToken.symbol}
          tokenImage={parseIpfsImage(sourceToken.image)}
          style={{ borderBottom: "none", borderRadius: "12px 12px 0px 0px" }}
          value={sourceInput}
          disabled={false}
        />
        <TokenInput
          address={targetToken.address}
          balance={formattedTargetTokenBalance}
          onChange={e => handleTargetInput(e.target.value)}
          isCollateral={isSourceDai}
          symbol={targetToken.symbol}
          tokenImage={parseIpfsImage(targetToken.image)}
          style={{ borderRadius: "0px 0px 12px 12px" }}
          value={targetInput}
          disabled={false}
        />
      </Styled.InputSection>
      {insufficientBalance && (
        <Styled.Insfficientbalance>
          {address ? "Insufficient balance" : "Login with your wallet"}
        </Styled.Insfficientbalance>
      )}

      {isConnected ? (
        <Button
          onClick={swapped ? handleSell : handleBuy}
          disabled={isDisabled}
          rounded
          style={{ width: "100%", marginTop: "24px" }}
        >
          {swapped
            ? `Swap ${metoken.symbol} for DAI`
            : hasApprovedDai
            ? `Swap DAI for ${metoken.symbol}`
            : `Approve DAI and Swap for $${metoken?.symbol}`}
          <ArrowForward fontSize="small" style={{ marginLeft: "8px" }} />
        </Button>
      ) : (
        <WalletConnectButton
          text={"Login to mint or burn"}
          style={{
            width: "100%",
            marginTop: "24px",
            backgroundColor: theme.palette.glass700,
            color: "white",
          }}
        />
      )}
      <ShouldRender condition={formattedSourceTokenBalance !== "0"}>
        <Styled.Stats>
          <ShouldRender condition={isOwner}>
            <Styled.Stat>
              <Styled.StatLeft>
                <Typography variant="ui_sm" color={theme.palette.glass600}>
                  Your {metoken.symbol} claim value
                </Typography>
                <Tooltip title="The value that an amount of meTokens can be redeemed for by its issuer">
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Styled.StatLeft>
              <Typography variant="ui_sm" color={theme.palette.glass900}>
                ${spendableHoldings}
              </Typography>
            </Styled.Stat>
          </ShouldRender>
          <ShouldRender condition={!isOwner}>
            <Styled.Stat>
              <Styled.StatLeft>
                <Typography variant="ui_sm" color={theme.palette.glass600}>
                  Your {metoken.symbol} spend value
                </Typography>
                <Tooltip title="The value that an amount of meTokens can be redeemed for by its issuer">
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Styled.StatLeft>
              <Typography variant="ui_sm" color={theme.palette.glass900}>
                ${spendableHoldings}
              </Typography>
            </Styled.Stat>
            <Styled.Stat>
              <Styled.StatLeft>
                <Typography variant="ui_sm" color={theme.palette.glass600}>
                  Your {metoken.symbol} sell value
                </Typography>
                <Tooltip title="The value that an amount of meTokens can be redeemed for by its issuer">
                  <IconButton sx={{ p: "0", ml: "6px" }}>
                    <InfoOutlined fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Styled.StatLeft>
              <Typography variant="ui_sm" color={theme.palette.glass900}>
                ${sellableHoldings}
              </Typography>
            </Styled.Stat>
          </ShouldRender>
        </Styled.Stats>
      </ShouldRender>
      <ShouldRender condition={!metoken}>
        <Typography variant="ui_sm" color={theme.palette.glass900}>
          This user has not created a metoken yet
        </Typography>
      </ShouldRender>
      <InteractionModal
        open={!!modalMessage}
        onClose={() => setModalMessage("")}
        text={modalMessage}
        txUrl={transactionUrl}
      />
    </Styled.TokenSwapContainer>
  );
};
