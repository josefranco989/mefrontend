import info from "images/info.svg";
import { useRef, useState } from "react";
import { CSSProperties } from "react";
import { parseIpfsImage } from "utilities/helpers";
import { useOutsideAlerter } from "hooks/useOutsideAlerter";
import caret from "@public/images/icons/caret.svg";

import * as Styled from "./styles";
import { useTheme } from "@mui/system";
import { Box } from "@mui/material";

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

export default function JsxDropdown({
  label,
  options,
  optional,
  placeholder,
  selected,
  setSelected,
  supportingText,
  style,
  tooltip,
  expandedRowStyle,
  expandedContainerStyle,
}: IJsxDropDown): JSX.Element {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOutsideAlerter(dropdownRef, () => setOpen(false));

  return (
    <div style={{ flex: 1 }}>
      <Styled.TopSection>
        {label && (
          <Styled.Label>
            <div>{label}</div>
            {tooltip && <img alt="Tooltip" src={info} />}
          </Styled.Label>
        )}
        {optional && <Styled.Optional>Optional</Styled.Optional>}
      </Styled.TopSection>
      <Styled.Dropdown
        onClick={() => setOpen(!open)}
        ref={dropdownRef}
        style={{
          border: `1px solid ${open ? theme.palette.glass400 : theme.palette.glass300}`,
          borderBottom: open ? "none" : `1px solid ${theme.palette.glass300}`,
          borderRadius: open ? "8px 8px 0px 0px" : "8px",
          ...style,
        }}
      >
        <Box display={"flex"} flexDirection={"row"} alignItems={"center"}>
          {selected ? (
            <Styled.InnerContainer>
              <Option
                displayText={selected.displayText}
                logo={selected.logo}
                isIpfsLogo={selected.isIpfsLogo}
                expandedRowStyle={{
                  ...expandedRowStyle,
                  borderTop: "none",
                }}
              />
            </Styled.InnerContainer>
          ) : (
            <Styled.InnerContainer className="placeholder">{placeholder}</Styled.InnerContainer>
          )}
          <Styled.Caret
            alt="Caret"
            src={caret.src}
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              marginRight: "8px",
              height: "5px",
            }}
          />
        </Box>
        {open && (
          <Styled.ExpandedContainer style={expandedContainerStyle}>
            {options.map(option => {
              const { value, displayText, logo, isIpfsLogo } = option;
              return (
                <div key={value} onClick={() => setSelected(option)}>
                  <Option
                    displayText={displayText}
                    logo={logo}
                    isIpfsLogo={isIpfsLogo}
                    expandedRowStyle={expandedRowStyle}
                  />
                </div>
              );
            })}
          </Styled.ExpandedContainer>
        )}
      </Styled.Dropdown>
      {supportingText && <Styled.SupportingText>{supportingText}</Styled.SupportingText>}
    </div>
  );
}

const Option = ({
  displayText,
  logo = "",
  isIpfsLogo = false,
  expandedRowStyle,
}: Omit<IJsxDropdownOption, "value">): JSX.Element => {
  const hasLogo = logo !== "";

  return (
    <Styled.ExpandedRow style={expandedRowStyle}>
      {hasLogo && (
        <img
          height={24}
          width={24}
          src={isIpfsLogo ? parseIpfsImage(logo) : logo}
          alt="logo"
          style={{ borderRadius: "50%", marginRight: "8px" }}
        />
      )}
      {displayText}
    </Styled.ExpandedRow>
  );
};
