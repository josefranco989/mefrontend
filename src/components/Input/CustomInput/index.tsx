import Button from "components/Button";
import { formatNumber } from "utilities/helpers";
import dai from "@public/images/logos/dai.png";
import * as Styled from "./styles";

type InputProps = {
  label?: string;
  textArea?: boolean;
  placeholder?: string;
  type?: string;
  name: string;
  value: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  optionalText?: string;
  error?: string;
  collateralApproximation?: number;
  symbol?: string;
  rows?: number;
  onMax?: () => void;
  balance?: string;
  rightComponent?: () => JSX.Element;
};

const CustomInput = ({
  label,
  textArea,
  placeholder,
  name,
  type,
  value,
  onChange,
  optionalText = "Optional",
  error = "",
  collateralApproximation,
  symbol,
  onMax,
  balance,
  rows,
  rightComponent,
}: InputProps) => {
  const hasOptionText = optionalText !== "Optional";
  const hasError = error !== "";
  const hasCollateralApproximation = collateralApproximation !== undefined;

  return (
    <Styled.Container>
      {label && (
        <Styled.LabelContainer>
          <Styled.LabelInnerContainer>
            <Styled.Label>{label}</Styled.Label>
          </Styled.LabelInnerContainer>
        </Styled.LabelContainer>
      )}
      {hasCollateralApproximation && !hasError && symbol && (
        <Styled.ExtraInfoText>
          Approx {formatNumber(collateralApproximation)} {symbol ? symbol : "DAI"}
        </Styled.ExtraInfoText>
      )}
      {hasOptionText && !hasError && <Styled.ExtraInfoText>{optionalText}</Styled.ExtraInfoText>}
      {hasError && <Styled.ErrorText>{error}</Styled.ErrorText>}
      {!textArea ? (
        <Styled.InputWrapper>
          <Styled.Input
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
          id={name}
          name={name}
          placeholder={placeholder}
          onChange={e => onChange && onChange(e)}
          value={value}
          rows={rows}
        />
      )}
    </Styled.Container>
  );
};

export default CustomInput;
