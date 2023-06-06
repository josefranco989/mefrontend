import { axiosClient } from "api";
import { IUser } from "utilities/types";

export const fetchAdminList = async () => {
  const response = await axiosClient.get<IUser[]>("/admin/list");
  return response.data;
};

export const addAdmin = async (address: string) => {
  const response = await axiosClient.post<IUser>(`/admin/${address}`);
  return response.data;
};

export const deleteAdmin = async (address: string) => {
  const response = await axiosClient.delete<IUser>(`/admin/${address}`);
  return response.data;
};

export const fetchPriorityOwners = async () => {
  const response = await axiosClient.get<IUser[]>("/admin/priorityOwners/list");
  return response.data;
};

export const addPriorityOwner = async (address: string) => {
  const response = await axiosClient.post<IUser>(`/admin/priorityOwners/${address}`);
  return response.data;
};

export const deletePriorityOwner = async (address: string) => {
  const response = await axiosClient.delete<IUser>(`/admin/priorityOwners/${address}`);
  return response.data;
};

export const reOrderPriorityOwner = async (newList: IUser[]) => {
  console.log({ newList });
  const response = await axiosClient.patch<IUser[]>("/admin/priorityOwners/list", { newList });
  return response.data;
};
