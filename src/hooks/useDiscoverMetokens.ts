import { fetchUsers } from "api/users";
import { getMetokens } from "graphql/getMetokens";
import { getOrbisProfileByAddress } from "utilities/helpers";
import { IOrbisProfile } from "utilities/types";
import { MeTokenCardNew } from "utils/types";
import { MeToken2 } from "web3/types";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID?.toString() ?? 5;

export const fetchDiscoverMeTokens = async ({
  first = 12,
  skip = 0,
  timeframe,
}: {
  first: number;
  skip: number;
  timeframe: string;
}) => {
  try {
    const listUsers = await fetchUsers(first, skip);
    const ownerAddresses = listUsers.map(user => user.address || "");

    const subgraphTokens = await getMetokens(+chainId, 1000, timeframe, ownerAddresses);
    const subgraphTokenMap = new Map<string, MeToken2>(
      subgraphTokens.meTokens.map(token => [token.owner.id, token]),
    );

    const orbisProfiles = await listUsers.reduce<Promise<IOrbisProfile[]>>(async (acc, current) => {
      const _profs = await acc;
      const { address, attributes } = current;
      if (attributes.hasMigrated) {
        const prof = await getOrbisProfileByAddress(address);
        if (prof) _profs.push({ ...prof, address });
      } else _profs.push(current.publicProfile);
      return _profs;
    }, Promise.resolve([]));

    const { meTokens } = subgraphTokens;
    console.log({ listUsers });
    console.log({ meTokens });
    console.log({ orbisProfiles });

    const emptyFormattedTokens: Array<MeTokenCardNew> = [];

    const formattedTokens = listUsers.reduce((result, listUser, index) => {
      const { address } = listUser;
      const subgraphToken = subgraphTokenMap.get(address || "");
      if (!subgraphToken) return result;

      const _profile = orbisProfiles.find(
        profile => profile.address?.toLowerCase() === address.toLowerCase(),
      );

      if (!_profile) return result;

      // FIXME: Solve TVL Hook
      const tvlChange = 0;
      // const tvlChange = calculateTVLChange(subgraphToken);
      const viewMeToken: MeTokenCardNew = {
        id: index + 1,
        // cta: () => router.push(ProfileLocation(address || '')),
        ownerName: _profile.username || "",
        ownerAddress: address,
        description: _profile.description || "",
        tags: [],
        pfp: _profile.pfp || "",
        cover: _profile.cover || "",
        metoken: {
          address: subgraphToken?.id || "",
          symbol: subgraphToken?.symbol || "",
          tvl: {
            change: tvlChange,
            current: subgraphToken?.state?.tvl || "",
          },
        },
      };
      result.push(viewMeToken);
      return result;
    }, emptyFormattedTokens);

    return { formattedTokens, error: false };
  } catch (e) {
    console.log("errored on: ", e);
    return { formattedTokens: [], error: true };
  }
};
