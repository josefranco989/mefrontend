import { Separator, ServicesDescription, ServicesHeading, ServicesWrapper } from "./styles";
import { useMediaQuery } from "@mui/material";
import { breakpoints } from "styles/theme";

const ServicesSettings = () => {
  const isMobile = !useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  return (
    <ServicesWrapper>
      {!isMobile && <ServicesHeading>{"Services"}</ServicesHeading>}
      <ServicesDescription>
        {
          "What are some interesting services people can hire you to complete for them? These will be listed publicly on your profile."
        }
      </ServicesDescription>
      <Separator />
    </ServicesWrapper>
  );
};

export default ServicesSettings;
