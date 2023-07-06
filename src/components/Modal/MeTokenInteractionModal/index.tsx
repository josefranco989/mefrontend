import { Modal } from "components/Modal";
import * as Styled from "./styles";
import { Spinner } from "components/Spinner";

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
        <Spinner color="#4486E9" height={30} margin={0} width={30} />
        <Styled.CreatingText>{text}</Styled.CreatingText>
        {txUrl ? (
          <Styled.Caption>
            View transaction on etherscan{" "}
            <a href={txUrl} rel="noreferrer" target="_blank">
              link
            </a>
          </Styled.Caption>
        ) : (
          <Styled.Caption>Please wait - this can take a couple of minutes</Styled.Caption>
        )}
      </Styled.ModalContainer>
    </Modal>
  );
}
