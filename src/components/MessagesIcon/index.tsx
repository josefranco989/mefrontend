import Badge, { BadgeProps } from "@mui/material/Badge";
import MailIcon from "@mui/icons-material/Mail";
import { styled } from "@mui/material/styles";

const BadgeIcon = styled(Badge)<BadgeProps>(({ theme }) => ({
  // backgroundColor: theme.palette.red400,
  marginRight: 32,
}));

export default function MessagesIcon() {
  return (
    <BadgeIcon badgeContent={4} color="primary">
      <MailIcon color="action" />
    </BadgeIcon>
  );
}
