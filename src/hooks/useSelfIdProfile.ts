import { BigNumber, constants, Contract, providers, utils } from "ethers";
import { EXPLORER_URLS, RPC_URLS, SUPPORTED_NETWORKS } from "../web3/constants";

import { CeramicProfile } from "contexts/Ceramic/types";
import { useEffect, useState } from "react";
import { getCeramicProfileByAddress, getMigrationStatus } from "utils/orbis";
import {
  // handleGetProfile,
  SelfIdProfile,
} from "utils/selfId";
import { getResolvedAddress } from "web3/helpers";

type useSelfIdProfileDetails = {
  // isLoadingProfile: boolean;
  selfIdProfile: SelfIdProfile | CeramicProfile | undefined | null;
};

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID?.toString() ?? 5;
const provider = new providers.JsonRpcProvider(RPC_URLS[Number(process.env.NEXT_PUBLIC_CHAIN_ID)]);

export const fetchSelfIdProfile = async (
  address: string,
  refresh = 0,
): Promise<useSelfIdProfileDetails | null | undefined> => {
  console.log(">>>> SELFID HOOK:");

  if (!address) return { selfIdProfile: null };

  try {
    const reslovedAddress = await getResolvedAddress(address);
    // TODO: Add getMigrationStatus to utils > Orbis
    const status = await getMigrationStatus(address);

    console.log("STATUS: >>> ", status);
    let profile: SelfIdProfile | CeramicProfile | undefined | null;

    // TODO: handleGetProfile uses cache.
    // Is deprecated? Will be?
    // if (status) {
    //   profile = await getCeramicProfileByAddress(address);
    // } else {
    // profile = await handleGetProfile(reslovedAddress);
    // }
    // Only working for status = true

    profile = await getCeramicProfileByAddress(address);

    console.log(">>> PROFILE: ", profile);

    return { selfIdProfile: profile };
  } catch (e) {
    console.log(e);
    return { selfIdProfile: null };
  }
};
