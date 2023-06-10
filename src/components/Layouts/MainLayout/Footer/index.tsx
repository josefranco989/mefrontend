import * as Styled from "./styles";

import metokensLogo from "@public/images/metokens_logo_white.svg";

const DISCORD_LINK = "https://discord.gg/ADDAvH7X";
const GITHUB_LINK = "https://github.com/meTokens/meTokens-core";
const MEDIUM_LINK = "https://www.medium.com/meTokens ";
const TWITTER_LINK = "https://www.twitter.com/jayfrankesq";
const POLICY_LINK =
  "https://metokenslabs.notion.site/Terms-of-Service-3f102d16b9a0426a951104c2a33e8ff1#:~:text=that%20you%20provide.-,Privacy,-The%20only%20information";
const TERMS_LINK =
  "https://metokenslabs.notion.site/Terms-of-Service-3f102d16b9a0426a951104c2a33e8ff1";

const LINKS = [
  { action: () => window.open(TERMS_LINK, "_blank"), text: "Terms" },
  { action: () => window.open(POLICY_LINK, "_blank"), text: "Privacy" },
  {
    action: () => window.open(DISCORD_LINK, "_blank"),
    text: "Discord",
  },
  { action: () => window.open(TWITTER_LINK, "_blank"), text: "Twitter" },
  { action: () => window.open(MEDIUM_LINK, "_blank"), text: "Medium" },
  {
    action: () => window.open(GITHUB_LINK, "_blank"),
    text: "GitHub",
  },
];

export default function Footer(): JSX.Element {
  return (
    <Styled.Wrapper>
      <img alt="Logo" src={metokensLogo.src} />
      <Styled.Links>
        {LINKS.map(({ action, text }) => (
          <Styled.Link variant="ui_sm" key={text} onClick={() => action()}>
            {text}
          </Styled.Link>
        ))}
      </Styled.Links>
      <Styled.Copyright variant="ui_xs">Copyright meTokens Inc. 2022</Styled.Copyright>
    </Styled.Wrapper>
  );
}
