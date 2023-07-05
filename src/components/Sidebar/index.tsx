import * as React from "react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Drawer from "@mui/material/Drawer";
import MeTokensAppBar from "components/Navbar/index";
import MenuItems from "./MenuItems";
import MenuItemsMobile from "./MenuItemsMobile";
import { WalletConnectButton } from "components/WalletButton";
import Banner from "components/Banner";
import { useReadSessionStorage } from "hooks/useSessionStorage";
import { useRegistryContract } from "hooks/contracts/useRegistryContract";
import { useWallet } from "hooks/useWallet";
import { ADDRESS_ZERO } from "web3/constants";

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

  const { address } = useWallet();

  const [userMeToken, setUserMeToken] = React.useState(false);

  // useEffect hook will render on client side
  // Needed to use sessionStorage
  React.useEffect(() => {
    if (sessionStorage.getItem("showBanner") === "false") {
      setShowBanner(false);
    } else {
      setShowBanner(true);
    }
    userHasMeToken();
  }, [address]);

  const { getOwnerMeToken } = useRegistryContract();

  const userHasMeToken = async () => {
    if (address) {
      const res = await getOwnerMeToken(address);
      console.log("res... ", res);
      if (res !== ADDRESS_ZERO) {
        console.log(process.env.NEXT_PUBLIC_DIAMOND_CONTRACT);
        console.log(address, res);
        setUserMeToken(true);
      }
    }
  };

  const [showBanner, setShowBanner] = React.useState(
    useReadSessionStorage("showBanner") == "false" ? false : true,
  );

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const onCloseBanner = () => {
    setShowBanner(false);
    sessionStorage.setItem("showBanner", "false");
  };

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <>
      <MeTokensAppBar handleDrawerToggle={handleDrawerToggle} />

      {showBanner && <Banner onCloseBanner={onCloseBanner} />}

      <Box
        sx={{
          display: "flex",
          border: 0,
        }}
      >
        <CssBaseline />

        <Box
          component="nav"
          sx={{
            width: { sm: drawerWidth },
            flexShrink: { sm: 0 },
            zIndex: 1,
            border: 0,
          }}
          aria-label="mailbox folders"
        >
          {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
          <Drawer
            container={container}
            variant="temporary"
            open={mobileOpen}
            anchor={"right"}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, // Better open performance on mobile.
            }}
            sx={{
              zIndex: 1,
              border: 0,
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": { boxSizing: "border-box", width: 300, border: 0 },
            }}
          >
            <div style={{ height: "100%", position: "relative" }}>
              <MenuItemsMobile showBanner={showBanner} />

              <div style={{ position: "absolute", bottom: "16px", paddingLeft: "16px" }}>
                <WalletConnectButton />
              </div>
            </div>
          </Drawer>

          <Drawer
            variant="permanent"
            sx={{
              display: { xs: "none", sm: "block" },
              "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, border: 0 },
            }}
            open
          >
            <MenuItems showBanner={showBanner} userMeToken={userMeToken} />
          </Drawer>
        </Box>
      </Box>
    </>
  );
}
