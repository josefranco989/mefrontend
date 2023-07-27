import { ADDRESS_ZERO } from "web3/constants";

export const metagameProfileQuery = async (address: string): Promise<boolean> => {
  if (address === "" || address === ADDRESS_ZERO) return false;
  const addr = address.toLowerCase();
  const data = await fetch("https://api.metagame.wtf/v1/graphql", {
    method: "POST",
    body: JSON.stringify({
      //   query: '{ player(where: {profile: { ethereumAddress: {_eq: "dysbulic"}}}) { profileLayout } }',
      query: `{ player (where: { ethereumAddress: {_eq: "${addr}" }}) { profileLayout }}`,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const parsedResponse = await data.json();
  const player = parsedResponse.data.player;
  if (!player || player?.length === 0) return false;
  const layoutItems = JSON.parse(player[0].profileLayout).layoutItems;
  const meTokenItem = layoutItems.find((item: any) => item.type.toLowerCase() === "metoken");
  if (!meTokenItem) return false;
  return true;
};
