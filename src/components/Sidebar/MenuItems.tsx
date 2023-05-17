import Link from "next/link";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import { styled } from "@mui/material/styles";
import ListItemText, { ListItemTextProps } from "@mui/material/ListItemText";
import { useAuth } from "contexts/Auth";

const MeTokensListItemText = styled(ListItemText)<ListItemTextProps>(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
}));

const MenuItems = () => {
  const { orbisProfile } = useAuth();

  return (
    <div>
      <Toolbar />
      <List>
        <Link href="/discover">
          <ListItem key="discover" disablePadding>
            <ListItemButton>
              <MeTokensListItemText primary={"Discover"} />
            </ListItemButton>
          </ListItem>
        </Link>

        {orbisProfile?.metoken ? (
          <Link href="/profile">
            <ListItem key="my-me-token" disablePadding>
              <ListItemButton>
                <MeTokensListItemText primary={"My meToken"} />
              </ListItemButton>
            </ListItem>
          </Link>
        ) : (
          <Link href="/create-token">
            <ListItem key="create-me-token" disablePadding>
              <ListItemButton>
                <MeTokensListItemText primary={"Create"} />
              </ListItemButton>
            </ListItem>
          </Link>
        )}

        <ListItem key="portfolio" disablePadding>
          <ListItemButton>
            <MeTokensListItemText primary={"My Portfolio"} />
          </ListItemButton>
        </ListItem>
        <ListItem key="dao" disablePadding>
          <ListItemButton>
            <MeTokensListItemText primary={"DAO"} />
          </ListItemButton>
        </ListItem>

        <Link href="/settings">
          <ListItem key="settings" disablePadding>
            <ListItemButton>
              <MeTokensListItemText primary={"Settings"} />
            </ListItemButton>
          </ListItem>
        </Link>

        <ListItem key="docs" disablePadding>
          <ListItemButton>
            <MeTokensListItemText primary={"Docs"} />
          </ListItemButton>
        </ListItem>
      </List>
    </div>
  );
};

export default MenuItems;
