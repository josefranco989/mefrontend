import gql from "fake-tag";
import { GetOwnersMeTokenQuery, GetOwnersMeTokenQueryVariables } from "graphql/autogen/types";
import { CLIENTS } from "graphql/client";
import { MeTokenDetails } from "graphql/fragments";
import { MeToken2 } from "web3/types";

import { parseMeToken } from "./utils";

const meTokenQuery = gql`
  query GetOwnersMeToken($owner: String!) {
    meTokens(first: 1, where: { owner: $owner }) {
      ...MeTokenDetails
    }
  }
  ${MeTokenDetails}
`;

const userQuery = gql`
  query GetMeTokensOwner($meTokenAddress: String!) {
    users(first: 1, where: { metoken: $meTokenAddress }) {
      id
    }
  }
`;

export const getOwnersMetoken = async (
  chainId: number,
  owner: string,
): Promise<MeToken2 | null> => {
  owner = owner.toLowerCase();
  const { data, error } = await CLIENTS[chainId]
    .query<GetOwnersMeTokenQuery, GetOwnersMeTokenQueryVariables>(meTokenQuery, {
      owner,
    })
    .toPromise();
  if (!data) {
    if (error) {
      throw error;
    }

    return null;
  }
  if (data.meTokens.length) {
    const parsedToken = parseMeToken(data.meTokens[0]);
    return { ...parsedToken };
  }
  return null;
};

export const getMetokensOwner = async (
  chainId: number,
  meTokenAddress: string,
): Promise<string | null> => {
  meTokenAddress = meTokenAddress.toLowerCase();
  const { data, error } = await CLIENTS[chainId]
    .query(userQuery, {
      meTokenAddress,
    })
    .toPromise();
  if (!data) {
    if (error) throw error;
    return null;
  }
  if (data.users.length) {
    const { id } = data.users[0];
    return id;
  }
  return null;
};
