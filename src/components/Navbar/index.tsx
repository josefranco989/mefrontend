import react, { useState } from "react";
import AppBar, { AppBarProps } from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container, { ContainerProps } from "@mui/material/Container";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import NavbarLogo from "./NavbarLogo";
import { WalletConnectButton } from "components/WalletButton";
import MessagesIcon from "components/MessagesIcon";
import SearchBox from "components/SearchBox";
import { styled, alpha } from "@mui/material/styles";
import Link from "next/link";
import { breakpoints } from "styles/theme";
import { useMediaQuery } from "@mui/material";

const settings = ["Profile", "Account", "Dashboard", "Logout"];

const MeTokensNavbar = styled(AppBar)<AppBarProps>(({ theme }) => ({
  zIndex: 999,
}));

const MeTokensNavbarContainer = styled(Container)<ContainerProps>(({ theme }) => ({
  borderBottom: 1,
  borderColor: theme.palette.glass100,
  zIndex: 999,
}));

const NavContainer = styled("div")(({ theme }) => ({
  boxSizing: "border-box",
  alignItems: "center",
  background: theme.palette.glass0,
  borderBottom: `1px solid ${theme.palette.glass200}`,
  display: "flex",
  height: "80px",
  justifyContent: "space-between",
  paddingInline: "16px",
  width: "100%",
  zIndex: 100,
  [`@media(min-width: ${breakpoints.sm}px)`]: {
    paddingInline: "32px",
  },
}));

const RightNavContainer = styled("div")(({ theme }) => ({
  alignItems: "center",
  display: "flex",
  justifyContent: "flex-end",
  gap: "26px",
  width: "250px",
}));

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const sm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <NavContainer>
      <img
        src={"/images/metokens_logo.svg"}
        alt="metokens"
        style={{ cursor: "pointer", zIndex: 999 }}
      />

      <SearchBox />

      <RightNavContainer>
        <WalletConnectButton />
      </RightNavContainer>
    </NavContainer>
    // <MeTokensNavbar position="fixed" elevation={0} sx={{ zIndex: 999, padding: 0 }}>
    //   <MeTokensNavbarContainer
    //     maxWidth="xl"
    //     style={{ paddingRight: "30px", paddingLeft: "10px", maxWidth: "100%" }}
    //   >
    //     <Toolbar disableGutters sx={{ borderBottom: 1 }}>

    //       <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "flex" } }}>
    //         <Link href="/discover">
    //           <NavbarLogo />
    //         </Link>
    //       </Box>

    //       <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
    //         <SearchBox />
    //       </Box>

    //       <Box sx={{ flexGrow: 0, display: { xs: "flex", md: "flex" } }}>
    //         <MessagesIcon />
    //       </Box>

    //       <Box sx={{ flexGrow: 0 }}>
    //         {/* <Tooltip title="Open settings"> */}
    //         <WalletConnectButton />
    //         {/* </Tooltip> */}
    //         <Menu
    //           sx={{ mt: "45px" }}
    //           id="menu-appbar"
    //           anchorEl={anchorElUser}
    //           anchorOrigin={{
    //             vertical: "top",
    //             horizontal: "right",
    //           }}
    //           keepMounted
    //           transformOrigin={{
    //             vertical: "top",
    //             horizontal: "right",
    //           }}
    //           open={Boolean(anchorElUser)}
    //           onClose={handleCloseUserMenu}
    //         >
    //           {settings.map(setting => (
    //             <MenuItem key={setting} onClick={handleCloseUserMenu}>
    //               <Typography textAlign="center">{setting}</Typography>
    //             </MenuItem>
    //           ))}
    //         </Menu>
    //       </Box>

    //     </Toolbar>

    //   </MeTokensNavbarContainer>
    // </MeTokensNavbar>
  );
}
export default ResponsiveAppBar;
