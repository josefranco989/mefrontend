import * as Styled from "./styles";

export function PortfolioSkeleton(): JSX.Element {
  return (
    <div>
      {new Array(6).fill("").map((_, i) => (
        <Styled.Row key={`portfolio-skeleton-${i}`}>
          <Styled.Avatar />
          <Styled.Rest />
        </Styled.Row>
      ))}
    </div>
  );
}
