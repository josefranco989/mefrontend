import { Modal } from "components/Modal";
import * as Styled from "./styles";
import { Spinner } from "components/Spinner";
import theme from "styles/theme/theme";

interface ITokenOwnershipModal {
  onClose: () => void;
  open: boolean;
  text: string;
  txUrl?: string;
}

export default function MetokenInteractionModal({
  onClose,
  open,
  text,
  txUrl,
}: ITokenOwnershipModal): JSX.Element {
  return (
    <Modal
      onClose={onClose}
      open={open}
      style={{ borderRadius: "20px", maxWidth: "432px", width: "90%" }}
    >
      <Styled.ModalContainer>
        <Spinner />
        <Styled.CreatingText>{text}</Styled.CreatingText>
        {txUrl ? (
          <Styled.Caption>
            View transaction on etherscan{" "}
            <a href={txUrl} rel="noreferrer" target="_blank">
              linl
            </a>
          </Styled.Caption>
        ) : (
          <Styled.Caption>Please wait - this can take a couple of minutes</Styled.Caption>
        )}
      </Styled.ModalContainer>
    </Modal>
  );
}
