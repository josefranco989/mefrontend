import { Message as TMessage } from "@xmtp/xmtp-js";
import Message from "../Message";
import * as Styled from "./styles";

type MessageProps = {
  messages: Array<TMessage>;
  messagesEndRef: React.MutableRefObject<HTMLDivElement | null>;
};

const MessageList = ({ messages, messagesEndRef }: MessageProps) => {
  let lastMessageDate: Date | undefined;

  const isOnSameDay = (d1?: Date, d2?: Date): boolean => {
    return d1?.toDateString() === d2?.toDateString();
  };

  return (
    <Styled.MessageList ref={messagesEndRef}>
      {messages.map((message, index) => {
        const dateHasChanged = !isOnSameDay(lastMessageDate, message.sent);
        lastMessageDate = message.sent;
        return <Message key={index} message={message} dateHasChanged={dateHasChanged} />;
      })}
    </Styled.MessageList>
  );
};

export default MessageList;
