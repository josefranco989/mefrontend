import { CSSProperties, useRef, useState } from "react";
import { useOutsideAlerter } from "hooks/useOutsideAlerter";
import theme from "styles/theme/theme";
import * as Styled from "./styles";

// const useStyles = createUseStyles((theme: MeTokensTheme) => ({
//   caret: {
//     transition: ".3s transform",
//   },
//   dropdown: ({ open }: { open: boolean }) => ({
//     ...theme.typography.ui.base,
//     alignItems: "center",
//     background: theme.color.glass100,
//     border: `1px solid ${open ? theme.color.glass400 : theme.color.glass300}`,
//     borderBottom: open ? "none" : `1px solid ${theme.color.glass300}`,
//     borderRadius: open ? "8px 8px 0px 0px" : "8px",
//     cursor: "pointer",
//     display: "flex",
//     justifyContent: "space-between",
//     padding: "18px 16px",
//     position: "relative",
//     width: "min(343px, 100%)",
//   }),
//   expandedContainer: {
//     background: theme.color.glass100,
//     border: `1px solid ${theme.color.glass400}`,
//     borderTop: "none",
//     borderRadius: "0px 0px 8px 8px",
//     left: "-1px",
//     maxHeight: "156px",
//     position: "absolute",
//     overflow: "auto",
//     top: "52px",
//     zIndex: 2,
//     width: "calc(100% + 2px)",
//   },
//   expandedRow: {
//     borderTop: `1px solid ${theme.color.glass300}`,
//     padding: "18px 16px",
//   },
//   label: {
//     ...theme.typography.ui.text6,
//     color: theme.color.glass800,
//   },
//   optional: {
//     ...theme.typography.ui.xs,
//     color: theme.color.glass600,
//     marginBottom: "9px",
//   },
//   supportingText: {
//     ...theme.typography.ui.xs,
//     color: theme.color.glass600,
//     marginTop: "8px",
//   },
//   topSection: {
//     alignItems: "center",
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "",
//   },
// }));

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
  tooltip,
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
