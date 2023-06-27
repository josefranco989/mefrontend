import { IPublicProfile } from "./auth";

export interface IOrbisProfile
  extends Omit<IPublicProfile, "id" | "userId" | "createdAt" | "updatedAt"> {}

export interface IServiceInput {
  name: string;
  description: string;
  cost: number;
  token: string;
}

export interface IService extends IServiceInput {
  id: string;
}

export type TypeWithOptions<T> = {
  [Property in keyof T]: T[Property];
};
