import * as Locations from "../Locations";
import { MeToken } from "web3/types";

import { INavItem } from "./types";

export const IPFS_BANNERS = [
  {
    height: 120,
    width: 343,
    mimeType: "image/png",
    src: "ipfs://Qmf5cGUkzH24zhzgeT3R6Q6nYZhEcEyaSYen8oecQP12DS",
  },
  {
    height: 120,
    width: 364,
    mimeType: "image/png",
    src: "ipfs://QmYcWWqYMFkzipCXLj9QwbRL8aAgPZhEdRDFrSkVeWoDnA",
  },
  {
    height: 120,
    width: 364,
    mimeType: "image/png",
    src: "ipfs://QmV8irGw8EGAT3DKkuohkJXqiSu5ptpQQCZxU6N22jXijE",
  },

  {
    height: 120,
    width: 364,
    mimeType: "image/png",
    src: "ipfs://QmXjPxiRocdZKLyzQeKcjCw9DJPPHr31uz43v7U5EQJXYA",
  },
  {
    height: 120,
    width: 364,
    mimeType: "image/png",
    src: "ipfs://QmVaQgD4yWxuz8jWeHUWQChU7PMERNFToyd9aM5FtMmFut",
  },
];

export const NAV_ITEMS = (metoken?: MeToken | null, address?: string | null): Array<INavItem> => {
  return [
    { name: "Discover", location: Locations.DiscoverLocation },
    {
      name: metoken ? "My meToken" : "Create",
      location: metoken ? Locations.ProfileLocation(address || "") : Locations.CreateTokenLocation,
    },
    {
      name: "My Portfolio",
      location: Locations.PortfolioLocation,
    },
    {
      name: "Settings",
      location: Locations.SettingsLocation,
      withMeToken: true,
      hasNotification: true,
    },
    {
      name: "Docs",
      location: "NA",
    },
  ];
};
