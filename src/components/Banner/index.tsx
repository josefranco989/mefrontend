import * as Styled from "./styles";

const Banner = ({ onCloseBanner }: { onCloseBanner: any }) => {
  return (
    <Styled.Banner>
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSfDe4SB3Z_oAFS37UrCvTddw5HIHLQuMa_sqUm7dcEZghsB0w/viewform"
        target="_blank"
        rel="noopener noreferrer"
      >
        Mainnet alpha is here! Stay up to date →
      </a>
      <Styled.CloseContainer onClick={onCloseBanner}>
        <img src={"/images/icons/close.svg"} alt={"Close"} />
      </Styled.CloseContainer>
    </Styled.Banner>
  );
};

export default Banner;
