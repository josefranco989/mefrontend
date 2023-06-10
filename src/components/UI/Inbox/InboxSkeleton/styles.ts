import { keyframes, styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

const shine = keyframes`
    0% { background-color: 'rgba(0, 0, 0, 0.25)' }
    50% { background-color: 'rgba(0, 0, 0, 0.1)' }
    100% { background-color: 'rgba(0, 0, 0, 0.25)' }
`;

export const Message = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: "5px";
  height: "14px";
  margin-top: "16px";
  width: "120px";
  @media (min-width: ${Breakpoints.sm}px) {
    width: "184px";
  }
`;

export const ProfileImage = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: "50%";
  height: "48px";
  width: "48px";
`;

export const Read = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: "5px";
  height: "14px";
  width: "62px";
`;

export const InnerContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  borderTop: "1px solid #E4EAF1",
  display: "flex",
  justifyContent: "space-between",
  padding: "24px 0",
}));

export const Username = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: "5px";
  height: "14px";
  width: "80px";
  @media (min-width: ${Breakpoints.sm}px) {
    width: "110px";
  }
`;
