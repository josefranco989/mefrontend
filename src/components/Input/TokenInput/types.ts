import { CSSProperties } from "react";

export type TokenInputProps = {
  address: string;
  name?: string;
  balance: number | string;
  disabled?: boolean;
  inputStyle?: CSSProperties;
  isCollateral: boolean;
  // eslint-disable-next-line
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onMax?: () => void;
  tokenImage: string;
  style?: CSSProperties;
  symbol: string;
  value: string;
};
