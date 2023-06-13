import Avatar from "components/Avatar";
import { Button } from "components/Button";
import CustomInput from "components/Input/CustomInput";
import { Modal } from "components/Modal";
import { useWallet } from "hooks/useWallet";
import { BigNumber, utils } from "ethers";
import daiLogo from "images/dai-logo.svg";
import { FC, useEffect, useState } from "react";
import { formatNumber, parseCurrencyAsBigNumber } from "utilities/helpers";
import { IOrbisProfile, IService } from "utilities/types";
import { CloseOutlined, OpenInNew } from "@mui/icons-material";
import { useFoundryContract } from "hooks/contracts/useFoundryContract";
import { useMetokenContract } from "hooks/contracts/useMetokenContract";
import { ADDRESS_ZERO } from "web3/constants";
import { Spinner } from "components/Spinner";
import { IMetokenDetails } from "utilities/types/metoken";
import { IconButton } from "@mui/material";
import * as Styled from "./styles";

const DAI_CONTRACT = process.env.NEXT_PUBLIC_DAI_CONTRACT;

interface BookServiceModalProps {
  open: boolean;
  onBookService: (memo: string) => Promise<void>;
  onClose: () => void;
  metoken: IMetokenDetails;
  profile: IOrbisProfile;
  service: IService;
  loadingMessage: string;
  txUrl: string;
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
}) => {
  const { address } = useWallet();

  const [metokenValue, setMetokenValue] = useState("");
  const [daiBalance, setDaiBalance] = useState(BigNumber.from("0"));
  const { calculateAssetsReturned } = useFoundryContract();
  const daiContract = useMetokenContract(DAI_CONTRACT || ADDRESS_ZERO);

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
  }, []);

  useEffect(() => {
    (async () => {
      const daiBalance = await daiContract.balanceOf(address as string);
      setDaiBalance(daiBalance);
    })();
  }, []);

  const meTokenBalance = Number(utils.formatEther(metoken.balance.toString())).toFixed(2);

  // const daiBalance = balances.DAI && formatNumber(utils.formatEther(balances.DAI), 2);

  const [memo, setMemo] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setMemo(value);
  };

  const notEnoughBalance = Number(meTokenBalance) < service.cost;

  const isLoading = loadingMessage !== "";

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
          <Styled.InfoHeading>Kay wears your TAG</Styled.InfoHeading>
          <Styled.InfoDescription>
            When you please this order, send Kay a private memo with your gamer tag ID. Upon
            receiving payment, Kay will get back to you within 2 business days to confirm your order
            and service details.
          </Styled.InfoDescription>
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
            <Styled.RightBalance>
              Balance: {formatNumber(utils.formatEther(daiBalance), 2)}
            </Styled.RightBalance>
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
              <Styled.RightBalance>Balance: {meTokenBalance}</Styled.RightBalance>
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
          onClick={() => onBookService(memo)}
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
