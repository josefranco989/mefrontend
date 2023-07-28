import { useState } from "react";
import MainLayout from "components/Layouts/MainLayout";
import {
  ComponentSection,
  ComponentWrapper,
  Content,
  Heading,
} from "components/UI/Settings/styles";
import SecondarySidebar from "components/UI/Settings/SecondarySidebar/SecondarySidebar";
import ProfileSettings from "components/UI/Settings/ProfileSettings";
import { useAuth } from "contexts/Auth";
import { useSearchParams } from "next/navigation";
import ServicesSettings from "components/UI/Settings/ServicesSettings";
import { withAuth } from "hoc";
import { AppsSettings } from "components/UI/Settings/Apps";
import { NotificationsSettings } from "components/UI/Settings/Notifications";
import { MigrateToOrbis } from "components/UI/Settings/MigratoOrbis";
import { ConnectOrbis } from "components/UI/Settings/ConnectOrbis";
import { useOrbisContext } from "contexts/Orbis";
import { HeadMeta } from "components/HeadMetaData";

const stepTabMap = new Map<string, number>([
  ["profile", 1],
  ["services", 2],
  ["apps", 3],
  ["notifications", 4],
]);

const Settings = () => {
  const { loading, hasMigrated } = useAuth();
  const { isConnected } = useOrbisContext();
  // const { search } = useLocation();
  const searchParams = useSearchParams();
  const landingTab = searchParams.get("tab");

  const getTabStep = () => {
    if (!landingTab) return 1;
    const tabStep = stepTabMap.get(landingTab);
    return tabStep || 1;
  };

  const [step, setStep] = useState<number>(getTabStep);

  if (!hasMigrated && !loading) {
    return (
      <MainLayout>
        <HeadMeta />
        <Content>
          <Heading>Settings</Heading>
          <MigrateToOrbis />
        </Content>
      </MainLayout>
    );
  }

  if (!isConnected) {
    return (
      <MainLayout>
        <HeadMeta />
        <Content>
          <Heading>Settings</Heading>
          <ConnectOrbis />
        </Content>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <HeadMeta />
      <Content>
        <Heading>Settings</Heading>
        <ComponentSection>
          <SecondarySidebar step={step} setStep={setStep} />
          <ComponentWrapper>
            {step === 1 && <ProfileSettings />}
            {step === 2 && <ServicesSettings />}
            {step === 3 && <AppsSettings />}
            {step === 4 && <NotificationsSettings />}
          </ComponentWrapper>
        </ComponentSection>
      </Content>
    </MainLayout>
  );
};

export default withAuth(Settings);
