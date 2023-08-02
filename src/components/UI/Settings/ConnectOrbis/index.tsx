import { FC } from "react";
import { OpenInNew, ArrowRightOutlined } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useWallet } from "hooks/useWallet";
import { useOrbisContext } from "contexts/Orbis";
import { Button } from "components/Button";
import * as Styled from "./styles";

const DISCORD_LINK = "https://discord.gg/ADDAvH7X";

export const ConnectOrbis: FC = () => {
  const { signer } = useWallet();
  const { connect, loading } = useOrbisContext();

  const connectOrbis = async () => {
    if (!signer) return;
    try {
      await connect(signer);
      return;
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
      toast.error("Something went wrong while initializing Orbis profile.");
    }
  };

  const isLoading = loading;

  return (
    <Styled.MigrationBoxContainer>
      <Styled.MigrationBoxHeader>Connect Orbis</Styled.MigrationBoxHeader>
      <div>
        <Styled.MigrationBoxDescription>
          To update your settings, you need to connect to Orbis, please confirm a signature in your
          wallet to update your profile. No on-chain transaction will be made with this signature.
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
        <Button style={{ borderRadius: "40px" }} onClick={connectOrbis}>
          {isLoading ? (
            <>
              Connecting... <ArrowRightOutlined sx={{ m: 0, p: 0 }} />
            </>
          ) : (
            <>
              Connect Orbis <ArrowRightOutlined sx={{ m: 0, p: 0 }} />
            </>
          )}
        </Button>
      </div>
    </Styled.MigrationBoxContainer>
  );
};
