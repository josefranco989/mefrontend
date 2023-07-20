import { Typography, styled } from "@mui/material";
import { HeadMeta } from "components/HeadMetaData";
import MainLayout from "components/Layouts/MainLayout";
import { AdminComponent } from "components/UI/AdminPortal/Admin";
import { PriorityUsersComponent } from "components/UI/AdminPortal/PriorityUsers";
import { withAdminRole } from "hoc/withAdminRole";
import { breakpoints } from "styles/theme";

export const AdminContainer = styled("div")(() => ({
  marginTop: "52px",
}));

export const Container = styled("div")(() => ({
  display: "grid",
  width: "100vh",
  gridTemplateColumns: "1fr",
  justifyContent: "space-between",
  marginTop: "22px",

  [`@media (min-width: ${breakpoints.sm}px)`]: {
    gridTemplateColumns: "1fr 1fr",
  },
}));

const Admin = () => {
  return (
    <MainLayout>
      <HeadMeta />
      <AdminContainer>
        <Typography variant="p_text2">Admin Panel</Typography>
        <Container>
          <AdminComponent />
          <PriorityUsersComponent />
        </Container>
      </AdminContainer>
    </MainLayout>
  );
};

export default withAdminRole(Admin);
