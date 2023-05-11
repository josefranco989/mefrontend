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
import ServicesSettings from "components/UI/Settings/ServicesSettings";

const stepTabMap = new Map<string, number>([
  ["profile", 1],
  ["services", 2],
  ["apps", 3],
  ["notifications", 4],
]);

const Settings = () => {
  const [step, setStep] = useState<number>(1);

  return (
    <MainLayout>
      <Content>
        <Heading>Settings</Heading>
        <ComponentSection>
          <SecondarySidebar step={step} setStep={setStep} />
          <ComponentWrapper>
            {step === 1 && <ProfileSettings />}
            {step === 2 && <ServicesSettings />}
          </ComponentWrapper>
        </ComponentSection>
      </Content>
    </MainLayout>
  );
};

export default Settings;
