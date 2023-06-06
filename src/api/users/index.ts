import { axiosClient } from "api";
import { IListUser, IUser } from "utilities/types/auth";
import { IPFSFile } from "utilities/types/web3";
import { IUpdateUserArgs } from "./types";
import { IOrbisProfile } from "utilities/types";
import axios from "axios";

export const fetchUsers = async (first: number, skip: number) => {
  const response = await axiosClient.get<IListUser[]>(`/user/list?first=${first}&skip=${skip}`);
  return response.data;
};

export const getUsers = async (users: string[]) => {
  const usersString = users.join(",");
  // const response = await axiosClient.get(`users/?users=${usersString}`);
  const response = await axios.get(
    `https://metokens-v2-server-dev.herokuapp.com/users/?users=${usersString}`,
  );
  return response.data;
};

export const uploadImage = async (files: FileList | File[]) => {
  const filesArr: (string | Blob)[] = Array.from(files);
  const formData = new FormData();
  filesArr.forEach((file: string | Blob, i) => {
    formData.append("file", file, files[i].name);
  });
  const response = await axiosClient.post<IPFSFile>("/user/upload", formData);
  return response.data;
};

export async function getUserAttribute<T>(attrName: string): Promise<T> {
  const urlQuery = `attributeName=${attrName}`;
  const response = await axiosClient.get<T>(`/user/attribute?${urlQuery}`);
  return response.data;
}

export const getMigrationStatus = async (address: string) => {
  const response = await axiosClient.get<boolean>(`/user/migration-status/${address}`);
  return response.data;
};

export async function setUserAttribute<T>(attrName: string, attrValue: T): Promise<boolean> {
  const response = await axiosClient.patch(`/user/attribute`, {
    key: attrName,
    value: attrValue,
  });
  return response.status === 200;
}

export async function setUserAttributePublic<T>(
  attrName: string,
  attrValue: T,
  address: string,
): Promise<boolean> {
  const response = await axiosClient.patch(`/user/attribute-public`, {
    address,
    key: attrName,
    value: attrValue,
  });
  return response.status === 200;
}

export const getProfile = async () => {
  const response = await axiosClient.get<IUser>("/user/profile");
  return response.data;
};

interface IUserInitialize {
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
}

export const initializeProfile = async (payload: IUpdateUserArgs) => {
  // initializeProfile -> Patch Request to /user/profile
  const response = await axiosClient.patch<IUser>("/user/profile", payload);
  return response.data;
};

export const updateProfile = async (updateProfileArgs: IUpdateUserArgs) => {
  const response = await axiosClient.patch<IUser>("/user/profile", updateProfileArgs);
  return response.data;
};

export const updateProfilePublic = async (updateProfileArgs: IUpdateUserArgs) => {
  const response = await axiosClient.patch<IUser>("/user/profile-public", updateProfileArgs);
  return response.data;
};

export const getPublicProfile = async (address: string) => {
  const response = await axiosClient.get<IOrbisProfile>(`/user/public-profile/${address}`);
  return response.data;
};

export const getSearchResults = async (query: string) => {
  const response = await axiosClient.get<IUser[]>(`/user/search?item=${query}`);
  return response.data;
};
