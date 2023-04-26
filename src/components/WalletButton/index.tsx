import { Typography } from "@mui/material";
import Button, { ButtonProps } from "@mui/material/Button";
import { styled } from "@mui/material/styles";

const WalletButton = styled(Button)<ButtonProps>(({ theme }) => ({
  background: theme.palette.glass100,
  color: theme.palette.glass400,
  borderColor: theme.palette.glass300,
  height: 48,
  borderRadius: "100px",
  textTransform: "lowercase",
}));

const Image = styled("img")({
  height: 32,
  width: 32,
  marginRight: 14,
});

export default function ShowWalletButton() {
  return (
    <WalletButton variant="outlined">
      <Image src="/images/others/profile_picture.png" />
      <Typography variant="sm">0x1234...a05t</Typography>
    </WalletButton>
  );
}
