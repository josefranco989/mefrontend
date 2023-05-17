import { IPFSFile } from "web3/ipfs";

import { RequestTypes, serverRequest } from "./serverRequest";

export const uploadFiles = async (files: FileList | File[]): Promise<IPFSFile[]> => {
  const filesArr: (string | Blob)[] = Array.from(files);
  const formData = new FormData();

  filesArr.forEach((file: string | Blob, i) => {
    formData.append("file", file, files[i].name);
  });

  const response = await serverRequest("upload", RequestTypes.Post, formData, {}, false);
  const result = await response.json();
  return result as unknown as IPFSFile[];
};
