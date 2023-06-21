import { ReactNode } from "react";
import { styled } from "@mui/material/styles";
import Sidebar from "components/Sidebar";

const Container = styled("div")(({}) => ({
  minHeight: "100vh",
  position: "relative",
}));

const Content = styled("div")(({}) => ({
  minHeight: "calc(100vh - 378px)",
  padding: "80px 16px 320px 16px",
}));

const ProfileLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Container>
      <Sidebar />
      <Content>{children}</Content>
    </Container>
  );
};

export default ProfileLayout;
