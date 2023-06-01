import { Typography, styled } from "@mui/material";
import Avatar from "components/Avatar";
import theme from "styles/theme/theme";

const ColumnWrapper = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
}));

type MeTokenColumnProps = {
  address: string;
  image?: string;
  ownerName: string;
  symbol: string;
};

export default function MeTokenColumn({
  address,
  image,
  ownerName,
  symbol,
}: MeTokenColumnProps): JSX.Element {
  console.log({ address, image });
  return (
    <ColumnWrapper>
      <Avatar address={address} height={40} image={image} width={40} />
      <div>
        <Typography variant="ui_text5" color={theme.palette.glass800}>
          {ownerName}
        </Typography>
        <Typography variant="ui_text5" color={theme.palette.glass800}>
          ${symbol}
        </Typography>
      </div>
    </ColumnWrapper>
  );
}
