export interface IUpdateUserArgs {
  email: string;
  username: string;
  metokenAddress: string;
  metokenName: string;
  metokenSymbol: string;
  ens?: string;
  pfp?: string;
  cover?: string;
  role?: Role;
}

export enum Role {
  ADMIN,
  USER,
  GUEST,
}
