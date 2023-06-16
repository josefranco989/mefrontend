import * as Styled from "./styles";

interface IChatSkeleton {
  onlyMessages?: boolean;
}

export const ChatSkeleton: React.FC<IChatSkeleton> = ({ onlyMessages = false }): JSX.Element => {
  return (
    <div>
      {!onlyMessages && (
        <Styled.Header>
          <Styled.HeaderFlexSection>
            <Styled.Avatar />
            <div>
              <Styled.Name />
              <Styled.Symbol />
            </div>
          </Styled.HeaderFlexSection>
          <Styled.HeaderFlexSection>
            <Styled.Button />
          </Styled.HeaderFlexSection>
        </Styled.Header>
      )}
      <Styled.Body>
        <Styled.MessageSection>
          <Styled.Message style={{ height: "36px", marginLeft: "auto", width: "152px" }} />
          <Styled.Message
            style={{
              borderBottomLeftRadius: "4px",
              height: "36px",
              marginTop: "16px",
              width: "238px",
            }}
          />
          <Styled.Message
            style={{
              borderTopLeftRadius: "4px",
              height: "88px",
              width: "339px",
            }}
          />
          <Styled.Message
            style={{
              borderBottomRightRadius: "4px",
              height: "36px",
              margin: "16px 0 0 auto",
              width: "314px",
            }}
          />
          <Styled.Message
            style={{
              borderBottomRightRadius: "4px",
              borderTopRightRadius: "4px",
              height: "88px",
              marginLeft: "auto",
              width: "300px",
            }}
          />
          <Styled.Message
            style={{
              borderTopRightRadius: "4px",
              height: "36px",
              marginLeft: "auto",
              width: "169px",
            }}
          />
          <Styled.Message style={{ height: "36px", marginTop: "16px", width: "152px" }} />
        </Styled.MessageSection>
        {!onlyMessages && <Styled.MessageInput />}
      </Styled.Body>
    </div>
  );
};
