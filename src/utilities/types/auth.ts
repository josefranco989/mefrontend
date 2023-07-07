import { IMetokenConfig } from "./metoken";
import { IService } from "./orbis";

export enum IRole {
  // eslint-disable-next-line
  ADMIN = "ADMIN",
  // eslint-disable-next-line
  USER = "USER",
  // eslint-disable-next-line
  GUEST = "GUEST",
}

export interface IPublicProfile {
  id: string;
  userId: string;
  address: string;
  ens: string;
  username: string;
  description: string;
  pfp: string;
  github: string;
  twitter: string;
  cover: string;
  services: IService[];
  metoken: IMetokenConfig;
  createdAt: string;
  updatedAt: string;
}

export interface IUser {
  id: string;
  role: IRole;
  address: string;
  email: string;
  isPriorityUser: boolean;
  priorityRank: number;
  messageThreshold: number;
  gateToken: string;
  notifications: string[];
  oneTimeKey: string;
  attributes: Record<string, string | number | boolean>;
  createdAt: string;
  updatedAt: string;
  publicProfile: IPublicProfile;
}

export interface IListUser {
  address: string;
  publicProfile: IPublicProfile;
  attributes: Record<string, string | number | boolean>;
}

export interface ITokens {
  accessToken: string;
  refreshToken: string;
}

export interface ILoginResponse {
  user: IUser;
  tokens: ITokens;
}

export interface ITypedData {
  domain: {
    chainId: string;
    name: string;
  };
  types: {
    "MeTokens Login Message": {
      name: string;
      type: string;
    }[];
  };
  value: {
    message: string;
  };
}

export interface INavItem {
  name: string;
  location: string;
  withAuth?: boolean;
  withMeToken?: boolean;
  hasNotification?: boolean;
}
