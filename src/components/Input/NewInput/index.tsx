import {
  Container,
  LabelContainer,
  LabelInnerContainer,
  Label,
  InputWrapper,
  Input,
  TextArea,
} from "./styles";

type InputProps = {
  label?: string;
  textArea?: boolean;
  placeholder?: string;
  name: string;
  value: string | number;
};

const NewInput = ({ label, textArea, placeholder, name, value }: InputProps) => {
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
          <Input placeholder={placeholder} type={"text"} name={name} value={value} />
        </InputWrapper>
      ) : (
        <TextArea placeholder={placeholder} name={name} value={value} />
      )}
    </Container>
  );
};

export default NewInput;
