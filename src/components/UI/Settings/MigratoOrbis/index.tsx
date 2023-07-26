import { FC } from "react";
import { OpenInNew, ArrowRightOutlined } from "@mui/icons-material";
import { useAuth } from "contexts/Auth";
import { toast } from "react-toastify";
import { useWallet } from "hooks/useWallet";
import { useOrbisContext } from "contexts/Orbis";
import { getOwnersMetoken } from "graphql/getMetoken";
import { Button } from "components/Button";
import * as Styled from "./styles";

const DISCORD_LINK = "https://discord.gg/ADDAvH7X";
const chainId = process.env.CHAIN_ID || "5";

export const MigrateToOrbis: FC = () => {
  const { address, signer } = useWallet();
  const { isConnected, connect, updateOrbisPorifle, loading } = useOrbisContext();
  const { publicProfile, setProfileState, loading: authLoading } = useAuth();

  const initilizeOrbisProfile = async () => {
    if (!address || !signer) return;
    try {
      if (!isConnected) {
        await connect(signer);
        return;
      }
      const _metoken = await getOwnersMetoken(Number(chainId), address);
      const _userProfile = {
        address: address as string,
        username: publicProfile?.username || "",
        description: publicProfile?.description || "",
        pfp: publicProfile?.pfp || "",
        cover: publicProfile?.cover || "",
        ens: publicProfile?.ens || "",
        github: publicProfile?.github || "",
        twitter: publicProfile?.twitter || "",
        metoken: publicProfile?.metoken || {
          address: _metoken?.id || "",
          name: _metoken?.name || "",
          symbol: _metoken?.symbol || "",
        },
        services: publicProfile?.services || [],
      };
      const updateStatus = await updateOrbisPorifle(_userProfile);
      if (updateStatus) {
        setProfileState(_userProfile);
        toast.info("Successfully initialized Orbis proifle!");
      } else toast.error("Could not initialize Orbis proifle!");
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      toast.error("Something went wrong while initializing Orbis profile.");
    }
  };

  const isLoading = loading || authLoading;

  return (
    <Styled.MigrationBoxContainer>
      <Styled.MigrationBoxHeader>Update your profile</Styled.MigrationBoxHeader>
      <div>
        <Styled.MigrationBoxDescription>
          To gain access to new upcoming features, including decentralized social media news feeds,
          please confirm a signature in your wallet to update your profile. No on-chain transaction
          will be made with this signature.
        </Styled.MigrationBoxDescription>
        <Styled.MigrationBoxInterface>
          <Styled.MigrationBoxDescription>
            Have questions? Reach out on
          </Styled.MigrationBoxDescription>
          <a href={DISCORD_LINK}>
            discord <OpenInNew />
          </a>
        </Styled.MigrationBoxInterface>
      </div>
      <div>
        <Button style={{ borderRadius: "40px" }} onClick={initilizeOrbisProfile}>
          {isLoading ? (
            <>
              Loading... <ArrowRightOutlined sx={{ m: 0, p: 0 }} />
            </>
          ) : isConnected ? (
            <>
              Connect Orbis <ArrowRightOutlined sx={{ m: 0, p: 0 }} />
            </>
          ) : (
            <>
              Update Profile <ArrowRightOutlined sx={{ m: 0, p: 0 }} />
            </>
          )}
        </Button>
      </div>
    </Styled.MigrationBoxContainer>
  );
};
