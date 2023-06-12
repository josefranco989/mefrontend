import { FC } from "react";
import { Modal } from "components/Modal";
import { OpenInNew } from "@mui/icons-material";
import { Spinner } from "components/Spinner";
import * as Styled from "./styles";

interface ITokenOwnershipModal {
  onClose: () => void;
  open: boolean;
  text: string;
  txUrl?: string;
}

export const InteractionModal: FC<ITokenOwnershipModal> = ({ onClose, open, text, txUrl }) => {
  return (
    <Modal
      onClose={onClose}
      open={open}
      style={{
        borderRadius: "20px",
        maxWidth: "432px",
        width: "90%",
      }}
    >
      <Spinner />
      <Styled.CreatingText variant="ui_text3">{text}</Styled.CreatingText>
      {txUrl ? (
        <Styled.Caption variant="ui_sm">
          View transaction on etherscan{" "}
          <a href={txUrl} rel="noreferrer" target="_blank">
            <OpenInNew />
          </a>
        </Styled.Caption>
      ) : (
        <Styled.Caption variant="ui_sm">
          Please wait - this can take a couple of minutes
        </Styled.Caption>
      )}
    </Modal>
  );
};
