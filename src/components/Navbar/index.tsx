import { useState } from "react";
import { useRouter } from "next/router";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { useMediaQuery } from "@mui/material";
import { useWallet } from "hooks/useWallet";
import { useAuth } from "contexts/Auth";
import { WalletConnectButton } from "components/WalletButton";
import SearchBox from "components/SearchBox";
import { Breakpoints } from "styles/theme/breakpoints";
import { DiscoverLocation, InboxLocation } from "Locations";
import * as Styled from "./styles";

// const settings = ["Profile", "Account", "Dashboard", "Logout"];

// const MeTokensNavbar = styled(AppBar)<AppBarProps>(({ theme }) => ({
//   zIndex: 999,
// }));

// const MeTokensNavbarContainer = styled(Container)<ContainerProps>(({ theme }) => ({
//   borderBottom: 1,
//   borderColor: theme.palette.glass100,
//   zIndex: 999,
// }));

function ResponsiveAppBar({ handleDrawerToggle }: { handleDrawerToggle: any }) {
  const { isConnected } = useWallet();
  const { unreadMessages } = useAuth();

  const router = useRouter();
  const sm = useMediaQuery(`(min-width: ${Breakpoints.sm}px)`);

  const [showMobileSearchbar, setShowMobileSearchbar] = useState(false);

  const handleSearchInMobile = () => {
    setShowMobileSearchbar(!showMobileSearchbar);
  };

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
