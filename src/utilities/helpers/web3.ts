import { IPFS_GATEWAY } from "utilities/constants/web3";

export const parseIpfsImage = (src: string): string => {
  if (!src) return "";
  const isIpfs = src.startsWith("ipfs://");
  if (!isIpfs) return src;
  const CID = src.split("ipfs://")[1];
  const parsedSrc = `${IPFS_GATEWAY}/ipfs/${CID}`;
  return parsedSrc;
};
