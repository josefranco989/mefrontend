import { FC, useState } from "react";
import { Button } from "components/Button";
import { Checkbox } from "@mui/material";
import { useMediaQuery } from "@mui/material";
import { toast } from "react-toastify";
import { useAuth } from "contexts/Auth";
import { IUpdateSettingsArgs } from "api/users/types";
import { breakpoints } from "styles/theme";
import { grey } from "@mui/material/colors";
import CustomInput from "components/Input/CustomInput";
import * as Styled from "./styles";

export const NotificationsSettings: FC = () => {
  const { settings, updateSettings } = useAuth();
  const [email, setEmail] = useState(settings?.email || "");
  const [notifBuys, setNotifBuys] = useState(settings?.notifications.includes("BUY") || false);
  const [notifSells, setNotifSells] = useState(settings?.notifications.includes("SELL") || false);
  const [updating, setUpdating] = useState(false);

  const saveProfileSettings = async () => {
    try {
      setUpdating(true);
      const _notifications: string[] = [];
      if (notifBuys) _notifications.push("BUY");
      if (notifSells) _notifications.push("SELL");
      const payload: IUpdateSettingsArgs = {
        email,
        notifications: _notifications,
        messageThreshold: settings?.messageThreshold,
        gateToken: settings?.gateToken,
      };
      const success = await updateSettings(payload);
      if (success) toast.success("Profile successfully updated.");
      else toast.error("Error updating profile.");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
      toast.error("Error updating profile.");
    } finally {
      setUpdating(false);
    }
  };

  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <Styled.NotificationsWrapper>
      {!isMobile && <Styled.NotificationsHeading>Notifications</Styled.NotificationsHeading>}
      <Styled.NotificationsDescription>
        We will only use your email for notifications
      </Styled.NotificationsDescription>
      <Styled.Separator></Styled.Separator>
      <CustomInput
        name="email"
        label="Email"
        optional={true}
        optionalText={"Optional and private"}
        onChange={e => setEmail(e.target.value)}
        value={email}
      />
      <Styled.CheckboxContainer>
        <div>Email me when...</div>
        <Styled.CheckboxSection>
          <Checkbox
            onClick={() => setNotifBuys(!notifBuys)}
            checked={notifBuys}
            sx={{
              "& .MuiSvgIcon-root": { fontSize: 28 },
              color: grey[900],
              "&.Mui-checked": {
                color: grey[900],
              },
            }}
          />
          <div>Somebody buys my meTokens</div>
        </Styled.CheckboxSection>
        <Styled.CheckboxSection>
          <Checkbox
            checked={notifSells}
            onClick={() => setNotifSells(!notifSells)}
            sx={{
              "& .MuiSvgIcon-root": { fontSize: 28 },
              color: grey[900],
              "&.Mui-checked": {
                color: grey[900],
              },
            }}
          />
          <div>Somebody sells my meTokens</div>
        </Styled.CheckboxSection>
      </Styled.CheckboxContainer>
      <Styled.Separator></Styled.Separator>
      <Styled.ButtonWrapper>
        <Button onClick={saveProfileSettings} loading={updating}>
          Save
        </Button>
      </Styled.ButtonWrapper>
    </Styled.NotificationsWrapper>
  );
};
