import { ServiceDescription, ServiceHeading, ServicesWrapper } from "./styles";
import { IOrbisProfile } from "utilities/types";
import { IMetokenDetails } from "utilities/types/metoken";
import Button from "components/Button";
import { ServiceRow } from "./ServiceRow";
import { useWallet } from "hooks/useWallet";
import { useRouter } from "next/router";
import * as Styled from "./styles";
import { IUseBalances } from "hooks/contracts/useBalances";

interface ServiceComponentProps {
  profileAddress: string;
  metoken: IMetokenDetails | null;
  orbisProfile: IOrbisProfile | null;
  balances: IUseBalances;
  // refreshProfie: () => void;
  // updateMeTokenState: () => Promise<void>;
}

const ServicesComponent = ({ metoken, orbisProfile, balances }: ServiceComponentProps) => {
  const renderServices = orbisProfile?.services && orbisProfile?.services.length > 0;
  const { address } = useWallet();
  const router = useRouter();

  const ownProfile = address?.toLowerCase() === orbisProfile?.address?.toLowerCase();

  const onAddUtility = () => {
    router.push("/settings?tab=services");
  };

  return (
    <ServicesWrapper>
      <ServiceHeading>${metoken?.symbol} Utility</ServiceHeading>
      {renderServices &&
        metoken &&
        orbisProfile?.services?.map((service, index) => {
          return (
            <ServiceRow
              key={index}
              service={service}
              ownProfile={ownProfile}
              profile={orbisProfile}
              metoken={metoken}
              balances={balances}
              // refreshProfie={refreshProfie}
              // updateMeTokenState={updateMeTokenState}
            />
          );
        })}
      {!renderServices && ownProfile && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Styled.ServiceDescription>
            You have not added any utilities yet
          </Styled.ServiceDescription>
          <div>
            <Button variant="secondary" size="small" rounded onClick={onAddUtility}>
              Add utility
            </Button>
          </div>
        </div>
      )}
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
