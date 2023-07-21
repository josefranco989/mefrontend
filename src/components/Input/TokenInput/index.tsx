import Image from "next/image";
import { formatNumber } from "utilities/helpers";
import { TokenInputProps } from "./types";
import Button from "components/Button";
import Avatar from "components/Avatar";
import * as Styled from "./styles";

const TokenInput = ({
  address,
  balance,
  disabled,
  inputStyle,
  isCollateral,
  onChange,
  onMax,
  tokenImage,
  style,
  symbol,
  value,
  name,
}: TokenInputProps) => {
  const parsedValue = !isNaN(Number(value)) ? value : value.replace(/,/g, "");

  return (
    <Styled.TokenInputContainer style={{ ...style }}>
      <div>
        <Styled.Input
          disabled={disabled}
          name={name}
          onChange={onChange}
          placeholder="0.00"
          style={{ ...inputStyle, width: onMax ? "70%" : "" }}
          type={"string"}
          value={parsedValue}
        />
        <Styled.Balance>{formatNumber(balance)}</Styled.Balance>
      </div>
      <Styled.TokenSection>
        {onMax && (
          <Button onClick={onMax} variant="secondary" rounded style={{ padding: "10px" }}>
            MAX
          </Button>
        )}
        {isCollateral ? (
          <Image
            alt="collateral-token"
            height={24}
            width={24}
            style={{ borderRadius: "50%" }}
            src={tokenImage}
          />
        ) : (
          <Avatar address={address} height={24} width={24} image={tokenImage}></Avatar>
        )}
        <div>{symbol}</div>
      </Styled.TokenSection>
    </Styled.TokenInputContainer>
  );
};

export default TokenInput;
