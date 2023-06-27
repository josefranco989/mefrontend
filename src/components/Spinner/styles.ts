import { keyframes, styled } from "@mui/material";

const rotate = keyframes`
    from { transform: rotate(-360deg) };
    to { transform: rotate(360deg) };
`;

export const SpinnerContainer = styled("div")(() => ({
  display: "inline-block",
  position: "relative",
  width: "25px",
  height: "25px",
}));

export const SpinnerInner = styled("div")`
  box-sizing: border-box;
  display: block;
  position: absolute;
  width: 30px;
  height: 30px;
  margin: 0px 3px 3px -3px;
  border: 5px solid #ffffff;
  border-radius: 50%;
  animation: ${rotate} 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  border-color: #ffffff transparent transparent transparent;

  &:nth-child(1) {
    animation-delay: -0.45s;
  }
  &:nth-child(2) {
    animation-delay: -0.3s;
  }
  &:nth-child(3) {
    animation-delay: -0.15s;
  }
`;
