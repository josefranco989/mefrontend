import IPFSGatewayTools from "@pinata/ipfs-gateway-tools/dist/browser";
import { ADDRESS_ZERO, IPFS_GATEWAY } from "web3/constants";
import dynamic from "next/dynamic";

const gatewayTools = new IPFSGatewayTools();

const parseIpfsImage = (src: string): string => {
  if (!src) return "";
  return gatewayTools.convertToDesiredGateway(src, IPFS_GATEWAY);
};

export default parseIpfsImage;
