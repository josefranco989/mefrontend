import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MailIcon from '@mui/icons-material/Mail';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import MeTokensAppBar from "components/Navbar/index";

const drawerWidth = 240;

interface Props {
    /**
     * Injected by the documentation to work in an iframe.
     * You won't need it on your project.
     */
    window?: () => Window;
}

export default function Sidebar(props: Props) {
    const { window } = props;
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <div>
            <Toolbar />
            <Divider />
            <List>
                <ListItem key="discover" disablePadding>
                    <ListItemButton>
                        <ListItemText primary={"Discover"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key="my-me-token" disablePadding>
                    <ListItemButton>
                        <ListItemText primary={"My meToken"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key="portfolio" disablePadding>
                    <ListItemButton>
                        <ListItemText primary={"Portfolio"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key="dao" disablePadding>
                    <ListItemButton>
                        <ListItemText primary={"DAO"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key="settings" disablePadding>
                    <ListItemButton>
                        <ListItemText primary={"Settings"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key="docs" disablePadding>
                    <ListItemButton>
                        <ListItemText primary={"Docs"} />
                    </ListItemButton>
                </ListItem>
            </List>
        </div>
    );

    const container = window !== undefined ? () => window().document.body : undefined;

    return (
        <>
            <MeTokensAppBar />

            <Box sx={{
                display: 'flex', border: 0
            }}>
                <CssBaseline />

                <Box
                    component="nav"
                    sx={{
                        width: { sm: drawerWidth }, flexShrink: { sm: 0 }, zIndex: 1, border: 0,
                    }}
                    aria-label="mailbox folders"
                >
                    {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
                    <Drawer
                        container={container}
                        variant="temporary"
                        open={mobileOpen}
                        onClose={handleDrawerToggle}
                        ModalProps={{
                            keepMounted: true, // Better open performance on mobile.
                        }}
                        sx={{
                            zIndex: 1,
                            border: 0,
                            display: { xs: 'block', sm: 'none' },
                            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 0 },
                        }}
                    >
                        {drawer}
                    </Drawer>

                    <Drawer
                        variant="permanent"
                        sx={{
                            display: { xs: 'none', sm: 'block' },
                            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 0 },
                        }}
                        open
                    >
                        {drawer}
                    </Drawer>
                </Box>
            </Box>
        </>
    );
}
