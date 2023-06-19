import { INavItem } from "utilities/types";
import * as Locations from "utilities/constants/locations";
import { MeToken } from "web3/types";

export const NAV_ITEMS = (address?: string | null): Array<INavItem> => {
  return [
    { name: "Discover", location: Locations.DiscoverLocation },
    {
      name: "My meToken",
      location: Locations.ProfileLocation(address || ""),
      withAuth: true,
      withMeToken: true,
    },
    {
      name: "Create",
      location: Locations.CreateTokenLocation,
      withAuth: false,
      withMeToken: false,
    },
    {
      name: "My Portfolio",
      location: Locations.PortfolioLocation,
      withAuth: true,
    },
    {
      name: "Settings",
      location: Locations.SettingsLocation,
      withMeToken: true,
      withAuth: true,
      hasNotification: true,
    },
    {
      name: "Docs",
      location:
        "https://metokenslabs.notion.site/Welcome-to-meTokens-37ea6c17ab7c44e19877f47a7ea50251",
    },
  ];
};
