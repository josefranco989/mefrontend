import { useMemo } from "react";
import { useRouter } from "next/router";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import { NAV_ITEMS } from "./constants";
import { useAuth } from "contexts/Auth";
import theme from "styles/theme/theme";
import { INavItem } from "utilities/types";
import * as Styled from "./styles";
import { useWallet } from "hooks/useWallet";

const MenuItems = ({ showBanner, userMeToken }: { showBanner: boolean; userMeToken: boolean }) => {
  const { orbisProfile, isConnected, publicProfile } = useAuth();
  const { address } = useWallet();

  // Fetch from publicProfile for users who have not migrated
  const metoken = orbisProfile?.metoken || publicProfile?.metoken;
  // const address = orbisProfile?.address || publicProfile?.address;

  const router = useRouter();

  const navItems = useMemo(() => {
    console.log(userMeToken);

    const filterNavItems = (item: INavItem) => {
      if (item.withAuth && !isConnected) {
        console.log("case 1", item);
        return false;
      } else if (item.withMeToken === true && userMeToken) {
        console.log("case 2", item);
        return true;
      } else if (item.withMeToken === false && !userMeToken) {
        console.log("case 3", item);
        return true;
      } else if (item.withMeToken === false && userMeToken) {
        console.log("case 2!", item);
        return false;
      } else if (item.withMeToken === true && !userMeToken) {
        console.log("case 3!", item);
        return false;
      } else {
        console.log("case 4", item);
        return true;
      }
    };

    const newNavItems = NAV_ITEMS(address).filter(item => filterNavItems(item));

    return newNavItems;
  }, [address, isConnected, metoken]);

  return (
    <div style={{ paddingTop: showBanner ? "4em" : "2em" }}>
      <Toolbar />
      <List>
        {navItems.map(navItem => {
          const active = router.pathname === navItem.location;
          return (
            <Styled.StyledLink key={navItem.name} href={navItem.location}>
              <ListItem key={navItem.name} disablePadding>
                <ListItemButton>
                  <Styled.StyledNavItemName
                    sx={
                      active ? { ...theme.typography.ui_text6, color: theme.palette.glass900 } : {}
                    }
                  >
                    {navItem.name}
                  </Styled.StyledNavItemName>
                </ListItemButton>
              </ListItem>
            </Styled.StyledLink>
          );
        })}
      </List>
    </div>
  );
};

export default MenuItems;
