import theme from "styles/theme/theme";
import * as Styled from "./styles";

const Banner = ({ onCloseBanner }: { onCloseBanner: any }) => {
  return (
    <Styled.Banner>
      <Styled.Link
        href="https://docs.google.com/forms/d/e/1FAIpQLSfDe4SB3Z_oAFS37UrCvTddw5HIHLQuMa_sqUm7dcEZghsB0w/viewform"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          ...theme.typography.ui_text5,
        }}
      >
        {"Mainnet alpha is here! Stay up to date →"}
      </Styled.Link>
      <Styled.CloseContainer onClick={onCloseBanner}>
        <img src={"/images/icons/close.svg"} alt={"Close"} />
      </Styled.CloseContainer>
    </Styled.Banner>
  );
};

export default Banner;
