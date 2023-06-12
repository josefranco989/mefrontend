import { FC } from "react";
import * as Styled from "./styles";

export const InboxSkeleton = (): JSX.Element => {
  return (
    <div style={{ marginBottom: "40px" }}>
      <Skeleton />
      <Skeleton />
      <Skeleton />
      <Skeleton />
      <Skeleton />
    </div>
  );
};

const Skeleton: FC = () => {
  return (
    <Styled.InnerContainer>
      <div style={{ alignItems: "center", display: "flex" }}>
        <Styled.ProfileImage />
        <div style={{ margin: "0px 0px 0px 21px" }}>
          <Styled.Username />
          <Styled.Message />
        </div>
      </div>
      <Styled.Read />
    </Styled.InnerContainer>
  );
};
