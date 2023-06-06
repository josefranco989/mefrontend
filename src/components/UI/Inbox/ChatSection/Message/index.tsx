import { Typography, useMediaQuery } from "@mui/material";
import { Message as TMessage } from "@xmtp/xmtp-js";
import { Breakpoints } from "styles/theme/breakpoints";
import * as Styled from "./styles";
import Avatar from "components/Avatar";
import { parseIpfsImage } from "utilities/helpers";
import { useRouter } from "next/router";
import { ProfileLocation } from "Locations";
import Button from "components/Button";
import { useWallet } from "hooks/useWallet";
import moment from "moment";
import { theme } from "styles/theme";
import Linkify from "linkify-react";

type MessageProps = {
  message: any;
  dateHasChanged: boolean;
};

const Message = ({ message, dateHasChanged }: MessageProps) => {
  const { address } = useWallet();

  const you = message.senderAddress?.toLowerCase() === address?.toLowerCase();

  console.log("INSIDE MSG>>> ", message.senderAddress?.toLowerCase(), address);

  return (
    <Styled.Container>
      {dateHasChanged && (
        <div>
          <Typography variant="p_xs" color="glass600" style={{ textAlign: you ? "right" : "left" }}>
            {moment(message.sent).format("MM/DD/YYYY")}
          </Typography>
        </div>
      )}
      <Styled.Wrapper
        style={{
          background: you ? theme.color.glass0 : theme.color.glass900,
          boxShadow: you
            ? "0px 4px 8px rgba(0, 0, 0, 0.04), 0px 0px 2px rgba(0, 0, 0, 0.06), 0px 0px 1px rgba(0, 0, 0, 0.04)"
            : "none",
          color: you ? theme.color.glass800 : theme.color.glass0,
          marginInline: you ? "auto 0px" : "0px auto",
        }}
      >
        <Linkify>
          <div style={{ wordBreak: "break-word" }}>{message.content}</div>
        </Linkify>

        <Styled.Timestamp>{moment(message.sent).format("HH:mm")}</Styled.Timestamp>

        {you && (
          <Styled.Received>
            <img src="/images/inbox/received.svg" />
          </Styled.Received>
        )}
      </Styled.Wrapper>
    </Styled.Container>
  );
};

export default Message;
