import { FC } from "react";
import { useMediaQuery } from "@mui/material";
import { AppRow } from "./AppRow";
import calIcon from "@public/images/apps-settings/cal-icon.svg";
import metagameIcon from "@public/images/apps-settings/metagame-icon.svg";
import xmtpIcon from "@public/images/apps-settings/xmtp-icon.svg";
import { XmtpSettings } from "./XmtpSettings";
import { breakpoints } from "styles/theme";
import * as Styled from "./styles";

const APPS_DATA = [
  {
    id: "xmtp",
    headline: "Token-gate your inbox with XMTP",
    icon: xmtpIcon.src,
    installed: true,
    coming: false,
  },
  {
    id: "metagame",
    headline: "Add your meToken to your MetaGame profile",
    icon: metagameIcon.src,
    installed: false,
    coming: false,
  },
  {
    id: "cal",
    headline: "Token-gate your calendar with Cal.com",
    icon: calIcon.src,
    installed: false,
    coming: true,
  },
];

export const AppsSettings: FC = () => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <Styled.AppsWrapper>
      {!isMobile && <Styled.AppsHeading>Apps</Styled.AppsHeading>}
      <Styled.AppsDescription>
        Install streamlined tools to expand the utility of your meToken.
      </Styled.AppsDescription>
      <Styled.Separator></Styled.Separator>
      <Styled.AppsContainer>
        {APPS_DATA.map((app, index) => {
          const { id, headline, icon, installed, coming } = app;
          return (
            <AppRow
              key={`${index}-${headline}`}
              headline={headline}
              icon={icon}
              installed={installed}
              coming={coming}
            >
              {id === "xmtp" && <XmtpSettings />}
            </AppRow>
          );
        })}
      </Styled.AppsContainer>
    </Styled.AppsWrapper>
  );
};
