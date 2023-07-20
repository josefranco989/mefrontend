import { ChangeEvent, FC, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Button } from "components/Button";
import JsxDropdown, { IJsxDropdownOption } from "components/JsxDropdown";
import { useAuth } from "contexts/Auth";
import { XmtpSettingsProps } from "./types";
import { useWallet } from "hooks/useWallet";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import {
  calculateRequiredCollateral,
  formatCurrency,
  formatNumber,
  parseCurrencyAsBigNumber,
} from "utilities/helpers";
import { IUpdateSettingsArgs } from "api/users/types";
import CustomInput from "components/Input/CustomInput";
import daiLogo from "images/dai-logo.svg";
import * as Styled from "./styles";
import { getMetoken } from "web3/metoken";
import { IMetokenDetails } from "utilities/types/metoken";
import { BigNumber } from "ethers";

export const XmtpSettings: FC<XmtpSettingsProps> = () => {
  const { orbisProfile, settings, updateSettings } = useAuth();
  const metoken = orbisProfile?.metoken;
  const [updating, setUpdating] = useState(false);
  const { address } = useWallet();

  const [priceEstimationData, setPriceEstimationData] = useState<IMetokenDetails | null>(null);

  useEffect(() => {
    initData();
  }, [metoken, address]);

  const initData = async () => {
    if (address) {
      try {
        const res = await getMetoken(address);
        setPriceEstimationData(res);
      } catch (e) {
        console.log(e);
      }
    }
  };

  const { calculateMeTokensMinted } = useFoundryContract();

  const options: Array<IJsxDropdownOption> = [
    {
      value: metoken?.symbol || "",
      displayText: metoken?.symbol || "",
      logo: orbisProfile?.pfp || "",
      isIpfsLogo: true,
    },
    {
      value: "DAI",
      displayText: `DAI`,
      logo: daiLogo.src,
      isIpfsLogo: false,
    },
  ];
  const [tokenOption, setTokenOption] = useState<IJsxDropdownOption>(
    settings?.gateToken === "DAI" ? options[0] : options[1],
  );
  const [msgThreshold, setMsgThreshold] = useState<string>(
    settings?.messageThreshold.toString() || "0",
  );
  const [collateralAmount, setCollateralAmount] = useState("");
  const symbol = tokenOption.value === "DAI" ? metoken?.symbol : "DAI";
  const optionalText = `Approx ${formatNumber(collateralAmount)} ${symbol}`;

  const hasChanged = useMemo(() => {
    return (
      settings?.gateToken !== tokenOption.value ||
      settings?.messageThreshold.toString() !== msgThreshold
    );
  }, [msgThreshold, tokenOption, settings?.gateToken, settings?.messageThreshold]);

  useEffect(() => {
    if (!metoken || !address) return;
    (async () => {
      const res =
        tokenOption.value === "DAI"
          ? await calculateMeTokensMinted(
              metoken.address,
              parseCurrencyAsBigNumber(msgThreshold || 0, "DAI"),
            )
          : priceEstimationData
          ? calculateRequiredCollateral(
              BigNumber.from(priceEstimationData?.balancePooled),
              BigNumber.from("1"),
              BigNumber.from(priceEstimationData?.baseY),
              parseCurrencyAsBigNumber(msgThreshold || 0),
              BigNumber.from(priceEstimationData?.reserveWeight),
              BigNumber.from(priceEstimationData?.supply),
            )
          : BigNumber.from("0");
      const formattedCurrency = formatCurrency(
        res.toString(),
        tokenOption.value === "DAI" ? "DAI" : metoken.symbol,
      );
      setCollateralAmount(formattedCurrency);
    })();
    // eslint-disable-next-line
  }, [metoken, address, msgThreshold, priceEstimationData, tokenOption.value]);

  const setThreshold = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setMsgThreshold(value);
  };

  const saveProfileSettings = async () => {
    if (!hasChanged) {
      toast.success("Profile successfully updated.");
      return;
    }
    try {
      setUpdating(true);
      const thresholdDecimal = msgThreshold.split(".")[1];
      const maxDecimalsThreshold = thresholdDecimal ? thresholdDecimal.slice(0, 18) : "";
      const thresholdInteger = msgThreshold.split(".")[0];
      const formattedThreshold = thresholdDecimal
        ? `${thresholdInteger}.${maxDecimalsThreshold}`
        : thresholdInteger;
      const payload: IUpdateSettingsArgs = {
        messageThreshold: formattedThreshold === "" ? 0 : Number(formattedThreshold),
        gateToken: tokenOption.value,
      };
      const status = await updateSettings(payload);
      if (status) toast.success("Profile successfully updated.");
      else toast.error("Error updating profile.");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
      toast.error("Error updating profile.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <>
      <CustomInput
        optionalText={optionalText}
        symbol={symbol}
        label="Minimum amount"
        onChange={setThreshold}
        value={msgThreshold}
        name={"cost"}
        subText={"A user must hold your meToken to message you"}
        rightComponent={() => (
          <JsxDropdown options={options} selected={tokenOption} setSelected={setTokenOption} />
        )}
        type="number"
      />
      <Styled.ButtonWrapper>
        <Button onClick={saveProfileSettings} loading={updating}>
          Save
        </Button>
      </Styled.ButtonWrapper>
    </>
  );
};
