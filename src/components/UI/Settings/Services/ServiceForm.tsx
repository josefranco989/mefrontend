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
import { useRegistryContract } from "hooks/contracts/useRegistryContract";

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
  const { getOwnerMeToken } = useRegistryContract();
  // const { infuraProvider: provider } = useInfuraProvider();
  const [collateralAmount, setCollateralAmount] = useState("");
  const [openForm, setOpenForm] = useState<boolean>(!hasServices || !!serviceToUpdate);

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
    try {
      (async () => {
        // await getMetoken(provider, "0x791deaa46a54ab16939b889c74e4cccbb4ab095d");
        const __metoken = await getOwnerMeToken("0x791deaa46a54ab16939b889c74e4cccbb4ab095d");
        console.log({ __metoken });
        const res =
          tokenOption.value === "DAI"
            ? await calculateMeTokensMinted(
                // provider,
                // DIAMOND_CONTRACT,
                metoken.address,
                parseCurrencyAsBigNumber(serviceInput.cost, "DAI"),
              )
            : await calculateAssetsReturned(
                // provider,
                // DIAMOND_CONTRACT,
                metoken.address,
                parseCurrencyAsBigNumber(serviceInput.cost, metoken.symbol),
                address || ADDRESS_ZERO,
              );
        const formattedCurrency = formatCurrency(
          res.toString(),
          tokenOption.value === "DAI" ? "DAI" : metoken.symbol,
        );
        setCollateralAmount(formattedCurrency);
      })();
    } catch (error) {
      console.log(error);
    }
  }, [metoken, provider, address, serviceInput.cost, tokenOption.value]);

  const optionalText = `Approx ${formatNumber(collateralAmount)} ${
    tokenOption.value === "DAI" ? metoken?.symbol : "DAI"
  }`;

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
          label="Minimum amount"
          onChange={setServiceInputs}
          value={serviceInput.cost}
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
          label="Minimum amount"
          onChange={setServiceInputs}
          name={"cost"}
          rightComponent={() => (
            <JsxDropdown options={options} selected={tokenOption} setSelected={setTokenOption} />
          )}
          value={serviceInput.cost}
          type="number"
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
