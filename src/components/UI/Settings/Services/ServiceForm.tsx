import { FC, useEffect, useState } from "react";
import { useWallet } from "hooks/useWallet";
import { Button } from "components/Button";
import CustomInput from "components/Input/CustomInput";
import JsxDropdown from "components/JsxDropdown";
import { formatNumber, formatCurrency, parseCurrencyAsBigNumber } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";
// import { calculateAssetsReturned, calculateMeTokensMinted } from "utilities/helpers";
import { IServiceFormProps } from "./types";
import { useAuth } from "contexts/Auth";
import * as Styled from "./styles";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";

export const ServiceForm: FC<IServiceFormProps> = ({
  serviceInput,
  handleAddService,
  setServiceInputs,
  tokenOption,
  setTokenOption,
  options,
  hasServices,
  addingService,
  serviceToUpdate,
  handleUpdateService,
  onCancelUpdate,
  updatingService,
  errors,
}) => {
  const { orbisProfile } = useAuth();
  const metoken = orbisProfile?.metoken;
  const { address, provider } = useWallet();
  const { calculateMeTokensMinted, calculateAssetsReturned } = useFoundryContract();
  const [collateralAmount, setCollateralAmount] = useState("");
  const [openForm, setOpenForm] = useState<boolean>(!hasServices || !!serviceToUpdate);

  const [isExpensiveThanSupply, setIsExpensiveThanSupply] = useState(false);

  const [optionalText, setOptionalText] = useState<string>("")
  const updateMode = !!serviceToUpdate;

  useEffect(() => {
    setOpenForm(!!serviceToUpdate);
  }, [serviceToUpdate]);

  const onAddService = async () => {
    await handleAddService();
    setOpenForm(false);
  };

  const onUpdateService = async () => {
    await handleUpdateService(serviceToUpdate?.id || "");
    setOpenForm(false);
  };

  useEffect(() => {
    const DIAMOND_CONTRACT = process.env.NEXT_PUBLIC_DIAMOND_CONTRACT;
    if (!DIAMOND_CONTRACT || !metoken || !provider) return;
    const isDaiSelected = tokenOption.value === "DAI";
    try {
      (async () => {
        const res = isDaiSelected
          ? await calculateMeTokensMinted(
            metoken.address,
            parseCurrencyAsBigNumber(serviceInput.cost, "DAI"),
          )
          : await calculateAssetsReturned(
            metoken.address,
            parseCurrencyAsBigNumber(serviceInput.cost, metoken.symbol),
            ADDRESS_ZERO,
          );
        const formattedCurrency = formatCurrency(
          res.toString(),
          isDaiSelected ? "DAI" : metoken.symbol,
        );
        handleCalculateReturnValue(formattedCurrency)
        setCollateralAmount(formattedCurrency);
        console.log(formattedCurrency)
      })();
    } catch (error) {
      console.log(error);
    }
    // eslint-disable-next-line
  }, [metoken, provider, address, serviceInput.cost, tokenOption.value]);

  // const optionalText = `
  // Approx ${formatNumber(collateralAmount)} ${tokenOption.value === "DAI" ? metoken?.symbol : "DAI"}
  // `;

  const handleCalculateReturnValue = (formattedCurrency: any) => {
    const isDaiSelected = tokenOption.value === "DAI";

    if (isDaiSelected) {
      setIsExpensiveThanSupply(false);
      setOptionalText(`Approx ${formatNumber(formattedCurrency)} ${metoken?.symbol}`)
    } else if (!isDaiSelected && +formattedCurrency != 0) {
      setIsExpensiveThanSupply(false);
      setOptionalText(`Approx ${formatNumber(formattedCurrency)} DAI`)
    } else if (!isDaiSelected && +formattedCurrency == 0 && +serviceInput.cost == 0 ) {
      setIsExpensiveThanSupply(false);
      setOptionalText(`${formatNumber(formattedCurrency)} DAI`)
    } else {
      setIsExpensiveThanSupply(true);
      setOptionalText(`∞ DAI`)
    }
  }

  if (!openForm) {
    return (
      <Styled.InputContainer>
        <Styled.ButtonWrapper>
          <Button variant="secondary" onClick={() => setOpenForm(true)}>
            Add +
          </Button>
        </Styled.ButtonWrapper>
      </Styled.InputContainer>
    );
  }

  return (
    <Styled.InputContainer>
      <CustomInput
        label="Service"
        placeholder="E.g., Retweet your tweet"
        onChange={setServiceInputs}
        name={"name"}
        value={serviceInput.name}
        error={errors.name}
      />
      <CustomInput
        label="Description"
        textArea
        placeholder="E.g., Send me a DM with a link to your tweet and I’ll retweet it."
        onChange={setServiceInputs}
        name={"description"}
        value={serviceInput.description}
        error={errors.description}
      />
      {tokenOption.value === "DAI" ? (
        <CustomInput
          optionalText={optionalText}
          symbol={metoken?.symbol}
          label="Cost"
          onChange={setServiceInputs}
          value={serviceInput.cost === 0 ? "" : serviceInput.cost}
          placeholder="0.0"
          name={"cost"}
          rightComponent={() => (
            <JsxDropdown options={options} selected={tokenOption} setSelected={setTokenOption} />
          )}
          type="number"
        />
      ) : (
        <CustomInput
          optionalText={optionalText}
          symbol="DAI"
          label="Cost"
          onChange={setServiceInputs}
          name={"cost"}
          value={serviceInput.cost === 0 ? "" : serviceInput.cost}
          placeholder="0.0"
          rightComponent={() => (
            <JsxDropdown options={options} selected={tokenOption} setSelected={setTokenOption} />
          )}
          type="number"
          warning={isExpensiveThanSupply ? "warning" : ""}
          subText={isExpensiveThanSupply ? `Warning: Service cost is higher than $${metoken?.symbol} supply. Cannot estimate DAI amount.` : ""}
        />
      )}
      <Styled.Separator></Styled.Separator>
      <Styled.ButtonWrapper>
        {hasServices && (
          <Button
            variant="secondary"
            onClick={() => {
              onCancelUpdate();
              setOpenForm(false);
            }}
          >
            Cancel
          </Button>
        )}
        <Button
          onClick={updateMode ? onUpdateService : onAddService}
          loading={addingService || updatingService}
        >
          {updateMode ? "Update" : "Save"}
        </Button>
      </Styled.ButtonWrapper>
    </Styled.InputContainer>
  );
};
