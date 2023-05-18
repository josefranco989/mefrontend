import { CSSProperties } from "react";
import { Typography, styled } from "@mui/material";
import { formatNumber } from "utilities/helpers";

type TokenInputProps = {
  address: string;
  balance: number | string;
  disabled?: boolean;
  inputStyle?: CSSProperties;
  isCollateral: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onMax?: () => void;
  tokenImage: string;
  style?: CSSProperties;
  symbol: string;
  value: string;
};

const TokenInputContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  background: theme.palette.glass0,
  border: `1px solid ${theme.palette.glass300}`,
  display: "flex",
  justifyContent: "space-between",
  padding: "16px",
}));

const Input = styled("input")(({ theme }) => ({
  ...theme.typography.ui_base,
  border: "none",
  color: theme.palette.glass900,
  outline: "none",
  "&::placeholder": {
    color: theme.palette.glass400,
  },
}));

const Balance = styled("div")(({ theme }) => ({
  ...theme.typography.ui_xs,
  color: theme.palette.glass600,
  marginTop: "4px",
}));

const TokenSection = styled("div")(({ theme }) => ({
  ...theme.typography.ui_text6,
  alignItems: "center",
  color: theme.palette.glass900,
  display: "flex",
  gap: "8px",
}));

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
}: TokenInputProps) => {
  const parsedValue = !isNaN(Number(value)) ? value : value.replace(/,/g, "");

  return (
    <TokenInputContainer style={{ ...style }}>
      <div>
        <Input
          disabled={disabled}
          onChange={onChange}
          placeholder="0.00"
          style={{ ...inputStyle }}
          type={"number"}
          value={parsedValue}
          onKeyPress={e => {
            if (e.code === "Minus") {
              e.preventDefault();
            }
          }}
        />
        <Balance>{formatNumber(balance)}</Balance>
      </div>
      <TokenSection></TokenSection>
    </TokenInputContainer>
  );
};

export default TokenInput;
