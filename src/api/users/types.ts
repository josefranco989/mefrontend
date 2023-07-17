import { IService } from "utilities/types";

export interface IInitializeUserArgs {
  address: string;
  email: string;
  username: string;
  description: string;
  metoken: {
    address: string;
    name: string;
    symbol: string;
  };
  ens?: string;
  github?: string;
  twitter?: string;
  pfp?: string;
  cover?: string;
}

export interface IUpdateUserArgs {
  email?: string;
  username?: string;
  ens?: string;
  services?: IService[];
  pfp?: string;
  cover?: string;
  github?: string;
  twitter?: string;
  description?: string;
  role?: Role;
}

export enum Role {
  // eslint-disable-next-line
  ADMIN,
  // eslint-disable-next-line
  USER,
  // eslint-disable-next-line
  GUEST,
}

export interface ISettings {
  gateToken: string;
  messageThreshold: number;
  email: string;
  notifications: string[];
}

export interface IUpdateSettingsArgs extends Partial<ISettings> {}
