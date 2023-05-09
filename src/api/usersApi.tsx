import { SelfIdProfile } from "utils/selfId";
import { RequestTypes, serverRequest } from "./serverRequest";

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

  console.log("Fetching users from api...");

  const fieldsString = fields.join(",");
  const urlQuery = `orderBy=${orderBy}&orderDirection=${orderDirection}&first=${first}&skip=${skip}&fields=${fieldsString}`;
  const response = await serverRequest(`users/list?${urlQuery}`, RequestTypes.Get);
  const tokens = await response.json();
  return tokens.users as SelfIdProfile[];
};
