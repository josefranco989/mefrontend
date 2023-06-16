import { keyframes, styled } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";

const shine = keyframes`
    0% { background-color: rgba(0, 0, 0, 0.25) }
    50% { background-color: rgba(0, 0, 0, 0.1) }
    100% { background-color: rgba(0, 0, 0, 0.25) }
`;

export const Header = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: theme.palette.glass0,
  padding: "0px 16px 25px 48px",

  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    header: {
      paddingInline: "0px",
    },
  },
}));

export const HeaderFlexSection = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
}));

export const MessageSection = styled("div")`
  height: calc(100vh - 283px);
  padding-bottom: 16px;
  overflow-y: auto;
`;

export const Avatar = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 50%;
  height: 40px;
  width: 40px;
`;

export const Body = styled("div")`
  padding: 12px;
`;

export const Button = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 100px;
  height: 32px;
  width: 90px;
`;

export const Message = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 16px;
  margin-top: 4px;
`;

export const MessageInput = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 80px;
  height: 48px;
`;

export const Name = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 16px;
  height: 16px;
  width: 116px;
`;

export const Symbol = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 5px;
  height: 14px;
  width: 47px;
  margin-top: 4px;
`;
