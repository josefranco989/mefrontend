import { SelfIdProfile } from "utils/selfId";
import axios from "axios";
// import { RequestTypes, serverRequest } from "./serverRequest";

type GetUsersResponse = {
  users: SelfIdProfile[];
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
