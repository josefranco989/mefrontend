import { Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Breakpoints } from "styles/theme/breakpoints";

const FooterWrapper = styled("div")(({ theme }) => ({
  boxSizing: "border-box",
  background: theme.palette.glass900,
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  gap: "32px",
  height: "auto",
  padding: "16px 24px",
  width: "100%",
  zIndex: 999999,
  bottom: 0,
  position: "fixed",
  [`@media(min-width: calc(${Breakpoints.sm}px - 125px))`]: {
    alignItems: "center",
    flexDirection: "row",
    gap: "0px",
    padding: "0px 32px",
    height: "60px",
    justifyContent: "space-between",
  },
}));

const FooterLinks = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  [`@media(min-width: calc(${Breakpoints.sm}px - 125px))`]: {
    flexDirection: "row",
  },
}));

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

export const Footer = () => {
  return (
    <FooterWrapper>
      <img alt="Logo" src={"/images/footer/metokens.svg"} />
      <FooterLinks>
        {LINKS.map(({ action, text }) => (
          <Typography
            key={text}
            onClick={() => action()}
            variant="ui_sm"
            color="glass0"
            sx={{ cursor: "pointer" }}
          >
            {text}
          </Typography>
        ))}
      </FooterLinks>
      <Typography variant="ui_xs" color="glass400">
        Copyright meTokens Inc. 2022
      </Typography>
    </FooterWrapper>
  );
};
