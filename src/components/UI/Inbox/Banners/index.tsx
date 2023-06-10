import * as Styled from "./styles";

interface IInEligiblibityBanner {
  peerTokenSymbol: string;
  peerGateToken: string;
  peerName: string;
  peerThreshold: string;
}

export const InEligiblibityBanner = ({
  peerTokenSymbol,
  peerGateToken,
  peerName,
  peerThreshold,
}: IInEligiblibityBanner) => {
  const isGateTokenDai = peerGateToken === "DAI";
  return (
    <Styled.InsufficientBalance>
      <Styled.HeadingSection>
        <Styled.ErrorIcon />
        <Styled.Heading>Insufficient ${peerTokenSymbol} in your wallet</Styled.Heading>
      </Styled.HeadingSection>
      <Styled.Description>
        {peerName} has token-gated their inbox. You must hold at least{" "}
        {isGateTokenDai ? `$${peerThreshold} worth of` : peerThreshold} ${peerTokenSymbol} in order
        to send them a message.
      </Styled.Description>
    </Styled.InsufficientBalance>
  );
};

export const ErrorBanner = () => {
  return (
    <Styled.InsufficientBalance>
      <Styled.HeadingSection>
        <Styled.ErrorIcon />
        <Styled.Heading>User not on XMTP network!</Styled.Heading>
      </Styled.HeadingSection>
      <Styled.Description>
        This user has not currently signed up on XMTP network. In order for them to send/receive
        messages they will need to sign up first.
      </Styled.Description>
    </Styled.InsufficientBalance>
  );
};
