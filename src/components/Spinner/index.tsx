import { CSSProperties } from "react";
import * as Styled from "./styles";

interface ISpinner {
  color?: string;
  height?: number;
  margin?: number;
  style?: CSSProperties;
  width?: number;
}

export function Spinner({ color, height, margin, style, width }: ISpinner): JSX.Element {
  return (
    <Styled.SpinnerContainer style={{ height, width, ...style }}>
      <Styled.SpinnerInner
        style={{
          borderColor: `#FFFFFF ${color} ${color} ${color}`,
          height: height && height * 1.15,
          margin: margin && margin,
          width: width && width * 1.15,
        }}
      />
      <Styled.SpinnerInner
        style={{
          borderColor: `#FFFFFF ${color} ${color} ${color}`,
          height: height && height * 1.15,
          margin: margin && margin,
          width: width && width * 1.15,
        }}
      />
      <Styled.SpinnerInner
        style={{
          borderColor: `#FFFFFF ${color} ${color} ${color}`,
          height: height && height * 1.15,
          margin: margin && margin,
          width: width && width * 1.15,
        }}
      />
      <Styled.SpinnerInner
        style={{
          borderColor: `#FFFFFF ${color} ${color} ${color}`,
          height: height && height * 1.15,
          margin: margin && margin,
          width: width && width * 1.15,
        }}
      />
    </Styled.SpinnerContainer>
  );
}
