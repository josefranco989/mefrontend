import { CSSProperties, useRef, useState } from "react";
import { useOutsideAlerter } from "hooks/useOutsideAlerter";
import theme from "styles/theme/theme";
import * as Styled from "./styles";

type IDropDown = {
  label?: string;
  placeholder?: string;
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  optional?: boolean;
  options: string[];
  style?: CSSProperties;
  supportingText?: string;
  tooltip?: string;
};

export function Dropdown({
  label,
  options,
  optional,
  placeholder,
  selected,
  setSelected,
  supportingText,
  style,
}: IDropDown): JSX.Element {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOutsideAlerter(dropdownRef, () => setOpen(false));

  return (
    <div style={{ flex: 1 }}>
      <Styled.TopSection>
        {label && (
          <Styled.LabelText>
            {label}
            {/* {tooltip && <img alt="Tooltip" src={info} />} */}
          </Styled.LabelText>
        )}
        {optional && <Styled.OptionalText>Optional</Styled.OptionalText>}
      </Styled.TopSection>
      <Styled.Dropdown
        open={open}
        onClick={() => setOpen(!open)}
        ref={dropdownRef}
        style={{ ...style }}
      >
        {selected ? (
          <div style={{ color: theme.palette.glass900 }}>{selected}</div>
        ) : (
          <div style={{ color: theme.palette.glass500 }}>{placeholder}</div>
        )}
        {/* <img
          alt="Caret"
          className={styles.caret}
          src={caret}
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        /> */}
        <Styled.Caret open={open} />
        {open && (
          <Styled.ExpandedContainer>
            {options.map(option => (
              <Styled.ExpandedRow key={option} onClick={() => setSelected(option)}>
                {option}
              </Styled.ExpandedRow>
            ))}
          </Styled.ExpandedContainer>
        )}
      </Styled.Dropdown>
      {supportingText && <Styled.SupportingText>{supportingText}</Styled.SupportingText>}
    </div>
  );
}
