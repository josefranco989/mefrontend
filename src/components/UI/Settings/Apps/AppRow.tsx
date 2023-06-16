import { FC, useState } from "react";
import caret from "@public/images/apps-settings/caret.svg";
import installedIcon from "@public/images/apps-settings/installed.svg";
import notInstalledIcon from "@public/images/apps-settings/not-installed.svg";
import { AppRowProps } from "./types";
import * as Styled from "./styles";

export const AppRow: FC<AppRowProps> = ({ headline, icon, installed, coming, children }) => {
  const [open, setOpen] = useState(false);

  if (coming) {
    return (
      <Styled.AppRow>
        <Styled.RowText variant="ui_text6">{headline}</Styled.RowText>
        <Styled.RowContent>
          <Styled.ContentLeft>
            <img alt="icon" src={icon} />
            <Styled.InstalledStatus installed={false} notInstalled={false} variant="ui_text5">
              Coming soon...
            </Styled.InstalledStatus>
          </Styled.ContentLeft>
        </Styled.RowContent>
      </Styled.AppRow>
    );
  }
  return (
    <Styled.AppRow>
      <Styled.RowText>{headline}</Styled.RowText>
      <Styled.RowContent>
        <Styled.ContentLeft>
          <img alt="icon" src={icon} />
          {installed ? (
            <Styled.LeftDetail>
              <img alt="icon" src={installedIcon.src} />
              <Styled.InstalledStatus installed={true} notInstalled={false} variant="ui_text5">
                Installed
              </Styled.InstalledStatus>
            </Styled.LeftDetail>
          ) : (
            <Styled.LeftDetail>
              <img alt="icon" src={notInstalledIcon.src} />
              <Styled.InstalledStatus installed={false} notInstalled={true} variant="ui_text5">
                Not Installed
              </Styled.InstalledStatus>
            </Styled.LeftDetail>
          )}
        </Styled.ContentLeft>
        <Styled.SettingsButton onClick={() => setOpen(!open)}>
          {open ? "Collapse settings" : "Expand settings"}
          <Styled.Caret
            alt="Caret"
            src={caret.src}
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Styled.SettingsButton>
      </Styled.RowContent>
      {open && children && <div>{children}</div>}
    </Styled.AppRow>
  );
};
