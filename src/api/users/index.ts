import { axiosClient } from "api";
import axios from "axios";
import { IUser } from "utilities/types/auth";
import { IPFSFile } from "utilities/types/web3";

export const fetchUsers = async (first: number, skip: number) => {
  const response = await axiosClient.get<IUser[]>(`/user/list?first=${first}&skip=${skip}`);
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

export const getUserAttribute = async (address: string, attrName: string): Promise<Response> => {
  const urlQuery = `attributeName=${attrName}`;
  const response = await axiosClient.get(`/users/get-attribute/${address}?${urlQuery}`);
  return response.data;
};
