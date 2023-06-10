import { ReactNode } from "react";
import { styled } from "@mui/material/styles";
import Sidebar from "components/Sidebar";
import MeTokensAppBar from "components/Navbar/index";
import Footer from "./Footer";

const Breakpoints = {
  xs: 320,
  sm: 768,
  md: 1200,
  lg: 1600,
};

const Container = styled("div")(({ theme }) => ({
  minHeight: "100vh",
  position: "relative",
}));

const Content = styled("div")(({ theme }) => ({
  minHeight: "calc(100vh - 378px)",
  padding: "80px 16px 320px 16px",
  // padding: "80px 0px 320px 0px",
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    marginLeft: "235px",
    padding: "100px 32px 120px 32px",
    minHeight: "calc(100vh - 180px)",
  },
}));

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Container>
      {/* <MeTokensAppBar /> */}
      <Sidebar />
      <Content>{children}</Content>
      <Footer />
    </Container>
  );
};

export default MainLayout;
