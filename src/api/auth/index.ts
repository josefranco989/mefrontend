import { axiosClient } from "api";
import { ILoginResponse, ITypedData } from "utilities/types/auth";

export const login = async (address: string, signedMessage: string) => {
  const response = await axiosClient.post<ILoginResponse>("/auth/login", {
    address,
    signedMessage,
  });
  return response.data;
};

export const getTypedData = async (address: string) => {
  const response = await axiosClient.get<ITypedData>(`/auth/user-key/${address}`);
  return response.data;
};
