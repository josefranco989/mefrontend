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

const MenuItemsMobile = ({ showBanner }: { showBanner: boolean }) => {
  const { orbisProfile, isConnected, userMeToken } = useAuth();
  const { address } = useWallet();

  const metoken = orbisProfile?.metoken;

  const router = useRouter();

  const navItems = useMemo(() => {
    const filterNavItems = (item: INavItem) => {
      if (item.withAuth === true && !isConnected) {
        return false;
      } else if (item.withMeToken === true && userMeToken) {
        return true;
      } else if (item.withMeToken === false && !userMeToken) {
        return true;
      } else if (item.withMeToken === false && userMeToken) {
        return false;
      } else if (item.withMeToken === true && !userMeToken) {
        return false;
      } else {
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
                      active
                        ? {
                            ...theme.typography.ui_text3,
                            color: theme.palette.glass900,
                            marginBottom: ".5em",
                          }
                        : {
                            ...theme.typography.ui_text3,
                            marginBottom: ".5em",
                          }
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

export default MenuItemsMobile;
