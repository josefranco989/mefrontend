import { SelfIdProfile } from "utils/selfId";
import axios from "axios";
import { KeyValuePair } from "utils/types";
// import { RequestTypes, serverRequest } from "./serverRequest";
import { RequestTypes, serverRequest } from "./serverRequest";
import { CeramicProfile } from "contexts/Ceramic/types";
import { axiosClient } from "api";

type GetUsersResponse = {
  users: SelfIdProfile[];
};

export const initializeProfile = async (payload: {
  address: string;
  email?: string;
  ens?: string | null | undefined;
  description?: string;
  name: string;
  metoken?: {
    address: string | undefined;
    name: string;
    symbol: string;
  };
  image?: {
    original: {
      src: string;
      mimeType: string;
      height: number;
      width: number;
    };
  };
  background?: {
    original: {
      src: string;
      mimeType: string;
      height: number;
      width: number;
    };
  };
}): Promise<Response> => {
  return serverRequest("user/profile/initialize", RequestTypes.Post, payload);
};

export const fetchUsers = async (
  first: number,
  skip: number,
  orderBy = "address",
  orderDirection = "asc",
  fields?: Array<string>,
): Promise<SelfIdProfile[]> => {
  fields = fields || [
    "name",
    "address",
    "background",
    "image",
    "description",
    "tags",
    "attributes",
  ];

  const fieldsString = fields.join(",");
  const urlQuery = `orderBy=${orderBy}&orderDirection=${orderDirection}&first=${first}&skip=${skip}&fields=${fieldsString}`;
  const url = `${process.env.NEXT_PUBLIC_API_URL}/users/list?${urlQuery}`;
  // Axios Implementation:
  const { data, status } = await axios.get<GetUsersResponse>(url);
  return data.users as SelfIdProfile[];
};

// Fixed:
// >>>>
export const setUserAttribute = async (
  attrName: string,
  attrValue: string | boolean | number | KeyValuePair<string | boolean | number>,
): Promise<Response> => {
  const payload = {
    attributeName: attrName,
    attributeValue: attrValue,
  };
  return serverRequest("users/add-attribute", RequestTypes.Post, payload);
};

export const getUserAttribute = async (address: string, attrName: string): Promise<Response> => {
  console.log("getUserAttribute HOOK >>>");
  const urlQuery = `attributeName=${attrName}`;
  return serverRequest(`users/get-attribute/${address}?${urlQuery}`, RequestTypes.Get);
};

export const copyCeramicProfileData = async (profilePayload: CeramicProfile): Promise<Response> => {
  return serverRequest(`users/profile`, RequestTypes.Patch, profilePayload);
};
