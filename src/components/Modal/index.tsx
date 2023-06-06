import { CSSProperties, ReactNode, useEffect } from "react";
import { Box, Modal as MuiModal } from "@mui/material";

type IModal = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  style?: CSSProperties;
};

const customeStyle = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
};

export function Modal({ open, onClose, children, style }: IModal): JSX.Element {
  return (
    <MuiModal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={{ backgroundColor: "white", ...customeStyle, ...style }}>{children}</Box>
    </MuiModal>
  );
}
