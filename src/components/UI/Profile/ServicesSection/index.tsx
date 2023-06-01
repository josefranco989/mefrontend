import { fetchOrbisProfile } from "hooks/useOrbisProfile";
import { MeToken } from "web3/types";
import { ServiceDescription, ServiceHeading, ServicesWrapper } from "./styles";
import { IOrbisProfile } from "utilities/types";
import { IMetokenDetails } from "utilities/types/metoken";

interface ServiceComponentProps {
  profileAddress: string;
  metoken: IMetokenDetails | null;
  orbisProfile: IOrbisProfile | null;
  // refreshProfie: () => void;
  // updateMeTokenState: () => Promise<void>;
}

const ServicesComponent = ({ metoken, orbisProfile }: ServiceComponentProps) => {
  const renderServices = orbisProfile?.services && orbisProfile?.services.length > 0;

  return (
    <ServicesWrapper>
      <ServiceHeading>${metoken?.symbol} Utility</ServiceHeading>
      {!renderServices && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <ServiceDescription>
            {orbisProfile?.username} has not added any utilities yet
          </ServiceDescription>
        </div>
      )}
    </ServicesWrapper>
  );
};

export default ServicesComponent;
