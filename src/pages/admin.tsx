import { Typography, styled } from "@mui/material";
import MainLayout from "components/Layouts/MainLayout";
import { AdminComponent } from "components/UI/AdminPortal/Admin";
import { PriorityUsersComponent } from "components/UI/AdminPortal/PriorityUsers";
import { withAdminRole } from "hoc/withAdminRole";
import { breakpoints } from "styles/theme";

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
      <Typography variant="ui_text2">Admin Panel</Typography>
      <Container>
        <AdminComponent />
        <PriorityUsersComponent />
      </Container>
    </MainLayout>
  );
};

export default withAdminRole(Admin);
