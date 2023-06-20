import Avatar from "components/Avatar";
import { Button } from "components/Button";
import CustomInput from "components/Input/CustomInput";
import { Modal } from "components/Modal";
import { useWallet } from "hooks/useWallet";
import { utils } from "ethers";
import daiLogo from "images/dai-logo.svg";
import { FC, useEffect, useState } from "react";
import { formatNumber, parseCurrencyAsBigNumber } from "utilities/helpers";
import { IOrbisProfile, IService } from "utilities/types";
import { CloseOutlined, OpenInNew } from "@mui/icons-material";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import { Spinner } from "components/Spinner";
import { IMetokenDetails } from "utilities/types/metoken";
import { IconButton } from "@mui/material";
import { IUseBalances } from "hooks/contracts/useBalances";
import * as Styled from "./styles";

interface BookServiceModalProps {
  open: boolean;
  // eslint-disable-next-line
  onBookService: (memo: string) => Promise<void>;
  onClose: () => void;
  metoken: IMetokenDetails;
  profile: IOrbisProfile;
  service: IService;
  loadingMessage: string;
  txUrl: string;
  balances: IUseBalances;
}

export const BookServiceModal: FC<BookServiceModalProps> = ({
  open,
  onBookService,
  onClose,
  metoken,
  profile,
  service,
  loadingMessage,
  txUrl,
  balances,
}) => {
  const { address } = useWallet();

  const [metokenValue, setMetokenValue] = useState("");
  const { calculateAssetsReturned } = useFoundryContract();

  const { daiBalance, meTokenBalance, updateBalances } = balances;

  useEffect(() => {
    if (!address) return;
    if (service.token === "DAI") return;
    (async () => {
      const value = await calculateAssetsReturned(
        metoken.address,
        parseCurrencyAsBigNumber(service.cost, metoken.symbol),
        address,
      );
      const _val = Number(utils.formatEther(value.toString())).toFixed(2);
      setMetokenValue(_val);
    })();
    // eslint-disable-next-line
  }, [address]);

  const formattedMeTokenBalance = formatNumber(utils.formatEther(meTokenBalance.toString()), 2);
  const formattedDaiBalance = formatNumber(utils.formatEther(daiBalance.toString()), 2);

  const [memo, setMemo] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setMemo(value);
  };

  const notEnoughBalance = Number(formattedMeTokenBalance) < service.cost;

  const isLoading = loadingMessage !== "";

  const handleBookService = async () => {
    await onBookService(memo);
    await updateBalances();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      style={{
        borderRadius: "20px",
        maxHeight: "646px",
        width: "min(100%, 496px)",
      }}
    >
      <Styled.HeaderSection>
        <Styled.HeaderInfo>
          <Styled.InfoHeading>{service.name}</Styled.InfoHeading>
          <Styled.InfoDescription>{service.description} </Styled.InfoDescription>
        </Styled.HeaderInfo>
        <IconButton onClick={onClose}>
          <CloseOutlined />
        </IconButton>
      </Styled.HeaderSection>
      {service.token === "DAI" ? (
        <Styled.CostSection>
          <Styled.CostLeft>
            <img alt="DAI" src={daiLogo.src} />
            <Styled.LeftTokenName>DAI</Styled.LeftTokenName>
          </Styled.CostLeft>
          <Styled.CostRight>
            <Styled.RightCost>{service.cost.toFixed(2)}</Styled.RightCost>
            <Styled.RightBalance>Balance: {formattedDaiBalance}</Styled.RightBalance>
          </Styled.CostRight>
        </Styled.CostSection>
      ) : (
        <>
          <Styled.CostSection>
            <Styled.CostLeft>
              <Avatar address={profile.address} image={profile.pfp} height={24} width={24} />
              <Styled.LeftTokenName>{service.token}</Styled.LeftTokenName>
            </Styled.CostLeft>
            <Styled.CostRight>
              <Styled.RightCost>{service.cost.toFixed(2)}</Styled.RightCost>
              <Styled.RightBalance>Balance: {formattedMeTokenBalance}</Styled.RightBalance>
            </Styled.CostRight>
          </Styled.CostSection>
          <Styled.ValueSection>
            <Styled.ValueTag>meToken value</Styled.ValueTag>
            <Styled.Value>${metokenValue}</Styled.Value>
          </Styled.ValueSection>
        </>
      )}
      <Styled.MemoSection>
        <CustomInput
          name="memo"
          optional
          label="Private memo"
          value={memo}
          onChange={handleInputChange}
          rows={5}
          textArea
        />
      </Styled.MemoSection>
      <Styled.InterfaceSection>
        <Button
          rounded
          style={{ width: "100%" }}
          onClick={handleBookService}
          disabled={notEnoughBalance}
          loading={isLoading}
        >
          {!isLoading ? (
            "Buy Service"
          ) : (
            <>
              <Spinner style={{ height: 20, margin: 0, width: 20 }} />
              <Styled.LoadingMessageText>{loadingMessage}</Styled.LoadingMessageText>
            </>
          )}
        </Button>
        {txUrl && isLoading && (
          <Styled.Caption>
            View transaction on etherscan{" "}
            <a href={txUrl} rel="noreferrer" target="_blank">
              <OpenInNew />
            </a>
          </Styled.Caption>
        )}
        {!txUrl && isLoading && (
          <Styled.Caption>Please wait - this can take a couple of minutes</Styled.Caption>
        )}
      </Styled.InterfaceSection>
    </Modal>
  );
};
