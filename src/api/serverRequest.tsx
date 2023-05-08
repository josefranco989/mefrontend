import { getTokenFromStore } from "../web3/auth";

export const RequestTypes = {
  Patch: "PATCH",
  Put: "PUT",
  Delete: "DELETE",
  Post: "POST",
  Get: "GET",
};

const defaultHeaders = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

export const serverRequest = async (
  url: string,
  method = RequestTypes.Get,
  data = {},
  headers = {},
  useDefaultHeaders = true,
): Promise<Response> => {
  url = `${process.env.NEXT_PUBLIC_API_URL}/${url}`;
  if (useDefaultHeaders) {
    headers = { ...headers, ...defaultHeaders };
  }

  // FIXME: 1st, deactivate getTokenFromStore because we dont have anymore access to the browser window
  // const authToken = getTokenFromStore();
  // if (authToken) {
  //   headers = { ...headers, Authorization: `Bearer ${authToken}` };
  // }

  if (method !== RequestTypes.Get) {
    let request;
    if (data instanceof FormData) {
      request = {
        headers,
        method,
        body: data,
      };
    } else {
      request = { headers, method, body: JSON.stringify(data) };
    }
    return fetch(url, request);
  }
  return fetch(url, { headers });
};
