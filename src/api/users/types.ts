import { IService } from "utilities/types";

export interface IInitializeUserArgs {
  address: string;
  email: string;
  username: string;
  metokenAddress: string;
  metokenName: string;
  metokenSymbol: string;
  ens?: string;
  pfp?: string;
  cover?: string;
  description?: string;
}

export interface IUpdateUserArgs {
  email?: string;
  username?: string;
  ens?: string;
  services?: IService[];
  pfp?: string;
  cover?: string;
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
