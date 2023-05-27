import { CSSProperties } from "react";

export type TokenInputProps = {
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
