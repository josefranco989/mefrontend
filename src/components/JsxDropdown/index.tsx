import { CSSProperties } from "react";

export interface IJsxDropdownOption {
  value: string;
  displayText: string;
  logo?: string;
  isIpfsLogo?: boolean;
  expandedRowStyle?: CSSProperties;
}

type IJsxDropDown = {
  label?: string;
  placeholder?: string;
  selected: IJsxDropdownOption;
  setSelected: React.Dispatch<React.SetStateAction<IJsxDropdownOption>>;
  optional?: boolean;
  options: IJsxDropdownOption[];
  style?: CSSProperties;
  expandedRowStyle?: CSSProperties;
  expandedContainerStyle?: CSSProperties;
  supportingText?: string;
  tooltip?: string;
};
