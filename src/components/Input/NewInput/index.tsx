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
};

const NewInput = ({ label, textArea, placeholder }: InputProps) => {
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
          <Input placeholder={placeholder} type={"text"} />
        </InputWrapper>
      ) : (
        <TextArea placeholder={placeholder} />
      )}
    </Container>
  );
};

export default NewInput;
