import {
  Container,
  LabelContainer,
  LabelInnerContainer,
  Label,
  InputWrapper,
  Input,
  TextArea,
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
  value: string | number;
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
    <Container>
      {label && (
        <LabelContainer>
          <LabelInnerContainer>
            <Label>{label}</Label>
          </LabelInnerContainer>
        </LabelContainer>
      )}

      {!textArea ? (
        <InputWrapper>
          <Input placeholder={placeholder} type={type ?? "text"} />
        </InputWrapper>
      ) : (
        <TextArea placeholder={placeholder} />
      )}
    </Container>
  );
};

export default NewInput;
