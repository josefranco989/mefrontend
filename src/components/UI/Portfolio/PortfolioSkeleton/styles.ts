import { keyframes, styled } from "@mui/material";

const shine = keyframes`
    0% { background-color: rgba(0, 0, 0, 0.25) }
    50% { background-color: rgba(0, 0, 0, 0.1) }
    100% { background-color: rgba(0, 0, 0, 0.25) }
`;

export const Row = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  borderBottom: `1px solid ${theme.palette.glass300}`,
  padding: "16px 0px",
  width: "100%",
}));

// export const Divider = styled("div")(({ theme }) => ({
//   background: theme.palette.glass300,
//   height: "1px",
//   marginBlock: "40px",
// }));

// export const Chart = styled("div")`
//   animation: ${shine} 2s ease-in-out infinite;
//   border-radius: 12px;
//   height: 290px;
//   width: 100%;
// `;

// export const RowContent = styled("div")`
//   animation: ${shine} 2s ease-in-out infinite;
//   border-radius: 8px;
//   height: 56px;
//   width: 100%;
// `;

// export const Tableheader = styled("div")`
//   animation: ${shine} 2s ease-in-out infinite;
//   border-radius: 12px;
//   height: 56px;
//   width: 24px;
// `;

export const Avatar = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 50%;
  height: 32px;
  width: 32px;
`;

export const Rest = styled("div")`
  animation: ${shine} 2s ease-in-out infinite;
  border-radius: 12px;
  height: 32px;
  width: 100%;
`;
