import { styled } from "@mui/material/styles";
import ResponsiveAppBar from "components/Navbar";
import { NAV_ITEMS } from "utils/data";

const Breakpoints = {
  xs: 320,
  sm: 768,
  md: 1200,
  lg: 1600,
};

// const navItems = NAV_ITEMS(false, address);

const navItems = [
  { name: "Discover", location: "/" },
  { name: "Create", location: "/" },
  { name: "My Portfolio", location: "/" },
  { name: "Settings", location: "/" },
  { name: "Docs", location: "/" },
];

const Navbar = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.glass0,
  display: "none",
  height: "calc(100vh - 80px)",
  flexDirection: "column",
  gap: "24px",
  padding: "40px 0 0 32px",
  position: "fixed",
  top: "100px",
  width: "235px",
  zIndex: 2,
  [`@media(min-width: ${Breakpoints.sm}px)`]: {
    display: "flex",
  },
}));

const NavItem = styled("div")(({ theme }) => ({
  cursor: "pointer",
}));

export default function Sidebar() {
  return (
    <>
      <ResponsiveAppBar />
      <Navbar>
        {navItems.map((item, index) => (
          <NavItem key={index}>
            <div style={{ display: "flex", gap: "6px" }}>{item.name}</div>
          </NavItem>
        ))}
      </Navbar>
    </>
  );
}
