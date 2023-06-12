import { useRef, useState } from "react";
import Button from "components/Button";
import EmojiPicker, { EmojiStyle } from "emoji-picker-react";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import { IconButton, useMediaQuery } from "@mui/material";
import { Breakpoints } from "styles/theme/breakpoints";
import { useOutsideAlerter } from "hooks/useOutsideAlerter";
import * as Styled from "./styles";
import CustomInput from "components/Input/CustomInput";

type ComposerProps = {
  peerHasToken: boolean;
  hasEnoughBalance: boolean;
  messageText: string;
  setMessageText: React.Dispatch<React.SetStateAction<string>>;
  handleSendMessage: () => Promise<void>;
};

export const Composer: React.FC<ComposerProps> = ({
  peerHasToken,
  hasEnoughBalance,
  messageText,
  setMessageText,
  handleSendMessage,
}): JSX.Element => {
  const [rows, setRows] = useState(1);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const cursorRef = useRef<any>(null);
  const emojiRef = useRef<null | HTMLInputElement>(null);

  const sm = useMediaQuery(`(min-width: ${Breakpoints.sm}px)`);

  const handleEmoji = (emoji: any, event: any) => {
    const copy = messageText.slice();
    setMessageText(copy.concat(emoji.emoji));
    setShowEmojiPicker(false);
  };

  const handleRows = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    let cursorPos = 0;
    if (cursorRef && cursorRef.current) {
      cursorPos = cursorRef.current.selectionStart;
    }
    if (e.key === "Enter" && rows < 6) setRows(rows + 1);
    if (e.key === "Backspace" && rows > 1 && cursorPos > 0 && messageText[cursorPos - 1] === "\n") {
      setRows(rows - 1);
    }
  };

  const handleSend = async () => {
    await handleSendMessage?.();
  };

  useOutsideAlerter(emojiRef, () => setShowEmojiPicker(false));

  const sendButtonDisable = messageText.length === 0 || (peerHasToken && !hasEnoughBalance);

  return (
    <Styled.Container>
      <Styled.TextArea
        onChange={e => setMessageText(e.target.value)}
        onKeyDown={e => handleRows(e)}
        placeholder="Start typing"
        ref={cursorRef}
        rows={rows}
        value={messageText}
      />
      <Styled.Options>
        {sm && (
          <div ref={emojiRef} style={{ position: "relative" }}>
            <IconButton onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
              <InsertEmoticonIcon />
            </IconButton>
            {showEmojiPicker && (
              <Styled.EmojiPickerWrapper>
                <EmojiPicker onEmojiClick={handleEmoji} emojiStyle={EmojiStyle.NATIVE} />
              </Styled.EmojiPickerWrapper>
            )}
          </div>
        )}
        <Button
          disabled={sendButtonDisable}
          onClick={handleSend}
          rounded
          style={{ padding: "10px 18px", marginRight: "10px" }}
        >
          Send
        </Button>
      </Styled.Options>
    </Styled.Container>
  );
};
