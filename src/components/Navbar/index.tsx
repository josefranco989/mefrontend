import react, { useState, useEffect } from "react";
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
import * as Styled from "./styles";
import { Breakpoints } from "styles/theme/breakpoints";
import { useWallet } from "hooks/useWallet";
import { useXmtp } from "contexts/Xmtp";
import { useRouter } from "next/router";
import { DiscoverLocation, InboxLocation } from "Locations";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { useAuth } from "contexts/Auth";

const settings = ["Profile", "Account", "Dashboard", "Logout"];

const MeTokensNavbar = styled(AppBar)<AppBarProps>(({ theme }) => ({
  zIndex: 999,
}));

const MeTokensNavbarContainer = styled(Container)<ContainerProps>(({ theme }) => ({
  borderBottom: 1,
  borderColor: theme.palette.glass100,
  zIndex: 999,
}));

function ResponsiveAppBar({ handleDrawerToggle }: { handleDrawerToggle: any }) {
  const { isConnected } = useWallet();
  const { unreadMessages } = useAuth();

  const router = useRouter();
  const sm = useMediaQuery(`(min-width: ${Breakpoints.sm}px)`);

  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileSearchbar, setShowMobileSearchbar] = useState(false);

  const handleSearchInMobile = () => {
    setShowMobileSearchbar(!showMobileSearchbar);
  };

  useEffect(() => {
    setShowMobileMenu(false);
    setShowMobileSearchbar(false);
  }, [sm]);

  return (
    <Styled.Container>
      {!showMobileSearchbar && (
        <img
          src={"/images/metokens_logo.svg"}
          alt="metokens"
          style={{ cursor: "pointer" }}
          onClick={() => router.push(DiscoverLocation)}
        />
      )}

      {(sm || showMobileSearchbar) && <SearchBox />}

      {!showMobileSearchbar && (
        <Styled.Right>
          {(sm || showMobileSearchbar) && isConnected && (
            <Styled.Inbox onClick={() => router.push(InboxLocation)}>
              <img alt="Inbox" src={"/images/icons/mail.svg"} width={25} />

              {unreadMessages != 0 && <Styled.Unread>{unreadMessages}</Styled.Unread>}
            </Styled.Inbox>
          )}

          {sm || showMobileSearchbar ? (
            <Styled.ButtonContainer>
              <WalletConnectButton />
            </Styled.ButtonContainer>
          ) : (
            <>
              {isConnected && <img alt="Inbox" src={"/images/icons/mail.svg"} width={25} />}

              <SearchIcon onClick={handleSearchInMobile} sx={{ fontSize: "1.7em" }} />
              <MenuIcon sx={{ fontSize: "1.6em" }} onClick={handleDrawerToggle} />
            </>
          )}
        </Styled.Right>
      )}
    </Styled.Container>
  );
}
export default ResponsiveAppBar;
