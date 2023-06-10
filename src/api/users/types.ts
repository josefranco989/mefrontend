export interface IUpdateUserArgs {
  address: string;
  email?: string;
  username: string;
  metokenAddress: string;
  metokenName: string;
  metokenSymbol: string;
  ens?: string;
  pfp?: string;
  cover?: string;
  description: string;
  role?: Role;
}

export enum Role {
  ADMIN,
  USER,
  GUEST,
}

export interface TokenThresholdResponse {
  gateToken: string;
  messageThreshold: number;
}
