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
      location: "NA",
      withMeToken: false,
      withAuth: false,
    },
  ];
};
