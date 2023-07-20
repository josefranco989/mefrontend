import Button from "components/Button";
import dai from "@public/images/logos/dai.png";
import * as Styled from "./styles";
import { CSSProperties } from "react";

type InputProps = {
  label?: string;
  textArea?: boolean;
  placeholder?: string;
  type?: string;
  name: string;
  value: string | number;
  // eslint-disable-next-line
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  // eslint-disable-next-line
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  optional?: boolean;
  optionalText?: string;
  error?: string;
  warning?: string;
  symbol?: string;
  rows?: number;
  onMax?: () => void;
  balance?: string;
  rightComponent?: () => JSX.Element;
  style?: CSSProperties;
  inputStyles?: CSSProperties;
  textAreaStyles?: CSSProperties;
  subText?: string;
  prependedLabel?: string;
};

const CustomInput = ({
  label,
  textArea,
  placeholder,
  name,
  type,
  value,
  onChange,
  optional = false,
  optionalText = "Optional",
  error = "",
  warning = "",
  symbol,
  onMax,
  balance,
  rows,
  rightComponent,
  style = {},
  subText,
  prependedLabel,
  onKeyDown,
  inputStyles,
  textAreaStyles,
}: InputProps) => {
  const hasError = error !== "";
  const hasOptionalText = optional || optionalText !== "Optional";

  return (
    <Styled.Container style={style}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {label && (
          <Styled.LabelContainer>
            <Styled.LabelInnerContainer>
              <Styled.Label>{label}</Styled.Label>
            </Styled.LabelInnerContainer>
          </Styled.LabelContainer>
        )}
        {hasOptionalText && !hasError && (
          <Styled.ExtraInfoText>{optionalText}</Styled.ExtraInfoText>
        )}
      </div>
      {hasError && <Styled.ErrorText>{error}</Styled.ErrorText>}
      {!textArea ? (
        <Styled.InputWrapper style={{ border: warning ? "1px solid #FFB01A" : "" }}>
          {prependedLabel && <Styled.PrependLabel>{prependedLabel}</Styled.PrependLabel>}
          <Styled.Input
            style={inputStyles}
            id={name}
            name={name}
            placeholder={placeholder}
            onChange={e => onChange && onChange(e)}
            type={type ?? "text"}
            value={value}
          />
          {onMax && <Button onClick={onMax}>Max</Button>}
          {balance && (
            <Styled.SymbolContainer>
              <img alt={"token symbol"} height={"14px"} width={"14px"} src={dai.src} />
              <div>DAI</div>
            </Styled.SymbolContainer>
          )}
          {rightComponent && rightComponent()}
          {symbol && !rightComponent && !balance && (
            <Styled.SymbolText>${symbol}</Styled.SymbolText>
          )}
        </Styled.InputWrapper>
      ) : (
        <Styled.TextArea
          style={textAreaStyles}
          id={name}
          name={name}
          placeholder={placeholder}
          onChange={e => onChange && onChange(e)}
          onKeyDown={onKeyDown}
          value={value}
          rows={rows}
        />
      )}
      {subText && <Styled.ExtraInfoText>{subText}</Styled.ExtraInfoText>}
    </Styled.Container>
  );
};

export default CustomInput;
