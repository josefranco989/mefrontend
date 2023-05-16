import {
  Container,
  LabelContainer,
  LabelInnerContainer,
  Label,
  InputWrapper,
  Input,
  TextArea,
  SubText,
} from "./styles";

import React, { CSSProperties } from "react";

type InputProps = {
  balance?: string;
  collateralApproximation?: number;
  approximatedCurrency?: string;
  disabled?: boolean;
  error?: string | false;
  id?: string;
  inputStyle?: CSSProperties;
  label?: string;
  name?: string;
  value: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onKeyPress?: (
    e: React.KeyboardEvent<HTMLInputElement> | React.KeyboardEvent<HTMLTextAreaElement>,
  ) => void;
  onMax?: () => void;
  optional?: boolean;
  optionalText?: string;
  placeholder?: string;
  prependedLabel?: string;
  rows?: number;
  style?: CSSProperties;
  subText?: string;
  symbol?: string;
  rightComponent?: () => JSX.Element;
  textArea?: boolean;
  type?: "text" | "number" | "password" | "email" | "tel" | "textarea";
};

const NewInput = ({
  balance,
  collateralApproximation,
  approximatedCurrency,
  disabled,
  error,
  id,
  inputStyle,
  label,
  name,
  onChange,
  onKeyPress,
  onMax,
  optional,
  optionalText = "Optional",
  placeholder,
  prependedLabel,
  rows,
  style,
  subText,
  symbol,
  textArea,
  type,
  value,
  rightComponent,
}: InputProps) => {
  return (
    <Container style={{ ...style }}>
      {label && (
        <LabelContainer>
          <LabelInnerContainer>
            <Label>{label}</Label>
          </LabelInnerContainer>
        </LabelContainer>
      )}

      {!textArea ? (
        <InputWrapper>
          <Input
            disabled={disabled}
            style={{ ...inputStyle, cursor: disabled ? "not-allowed" : "text" }}
            id={id}
            name={id}
            placeholder={placeholder}
            onChange={e => onChange && onChange(e)}
            onKeyDown={e => onKeyPress && onKeyPress(e)}
            type={type ?? "text"}
            value={value}
          />
        </InputWrapper>
      ) : (
        <TextArea placeholder={placeholder} name={name} value={value} />
      )}
      {subText && <SubText>{subText}</SubText>}
    </Container>
  );
};

export default NewInput;
