import { Typography, useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";
import { styled } from "@mui/material/styles";
import { keyframes } from "@mui/system";
import Skeleton, { SkeletonProps } from "@mui/material/Skeleton";

const Container = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "24px",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexDirection: "row",
    gap: "64px",
    // marginTop: '40px',
  },
}));

const LeftColumn = styled("div")(({ theme }) => ({
  width: "100%",
}));

const ProfileHeader = styled(Skeleton)<SkeletonProps>(({ theme }) => ({
  borderRadius: "12px",
  height: "460px",
  width: "100%",
}));

const TokenSwap = styled(Skeleton)<SkeletonProps>(({ theme }) => ({
  borderRadius: "12px",
  height: "373px",
  marginTop: "0px",
  width: "100%",
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    flexShrink: 0,
    marginTop: "18px",
    width: "405px",
  },
}));

const Divider = styled(Skeleton)<SkeletonProps>(({ theme }) => ({
  background: theme.palette.glass300,
  height: "1px",
  marginBlock: "40px",
}));

const Chart = styled(Skeleton)<SkeletonProps>(({ theme }) => ({
  borderRadius: "12px",
  height: "290px",
}));

const TableHeader = styled(Skeleton)<SkeletonProps>(({ theme }) => ({
  borderRadius: "12px",
  height: "56px",
  marginBottom: "24px",
}));

const Row = styled("div")(({ theme }) => ({
  alignItems: "center",
  borderBottom: `1px solid ${theme.palette.glass300}`,
  display: "flex",
  paddingBlock: "8px",
  width: "100%",
}));

const RowContent = styled(Skeleton)<SkeletonProps>(({ theme }) => ({
  alignItems: "center",
  borderBottom: `1px solid ${theme.palette.glass300}`,
  display: "flex",
  paddingBlock: "8px",
  width: "100%",
}));

const ProfileSkeleton = () => {
  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <Container>
      <LeftColumn>
        <ProfileHeader />
        {!sm && <TokenSwap />}
        <Divider />
        <Chart />
        <Divider />
        <Typography variant="ui_text3" color="glass800">
          {"Community"}
        </Typography>
        <Divider style={{ marginBlock: "24px" }} />
        <TableHeader />
        {new Array(6).fill("").map((_, i) => (
          <Row key={`profile-skeleton-${i}`}>
            <RowContent />
          </Row>
        ))}
      </LeftColumn>
      {sm && <TokenSwap />}
    </Container>
  );
};

export default ProfileSkeleton;
