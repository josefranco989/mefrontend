import react, { useState } from 'react';
import AppBar, { AppBarProps } from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container, { ContainerProps } from "@mui/material/Container";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import NavbarLogo from "./NavbarLogo";
import WalletButton from "components/WalletButton";
import MessagesIcon from "components/MessagesIcon";
import SearchBox from "components/SearchBox";
import { styled } from "@mui/material/styles";

const settings = ["Profile", "Account", "Dashboard", "Logout"];

const MeTokensNavbar = styled(AppBar)<AppBarProps>(({ theme }) => ({
    zIndex: 999
}));

const MeTokensNavbarContainer = styled(Container)<ContainerProps>(({ theme }) => ({
    borderBottom: 1,
    borderColor: theme.palette.glass100,
    zIndex: 999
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

    return (
        <MeTokensNavbar position="static" elevation={0} sx={{ zIndex: 999 }}>
            <MeTokensNavbarContainer maxWidth="xl">
                <Toolbar disableGutters sx={{ borderBottom: 1 }}>
                    <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "flex" } }}>
                        <NavbarLogo />
                    </Box>

                    <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
                        <SearchBox />
                    </Box>

                    <Box sx={{ flexGrow: 0, display: { xs: "flex", md: "flex" } }}>
                        <MessagesIcon />
                    </Box>

                    <Box sx={{ flexGrow: 0 }}>
                        <Tooltip title="Open settings">
                            <WalletButton />
                        </Tooltip>
                        <Menu
                            sx={{ mt: "45px" }}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: "top",
                                horizontal: "right",
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: "top",
                                horizontal: "right",
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            {settings.map(setting => (
                                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                    <Typography textAlign="center">{setting}</Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                </Toolbar>
            </MeTokensNavbarContainer>
        </MeTokensNavbar>
    );
}
export default ResponsiveAppBar;
