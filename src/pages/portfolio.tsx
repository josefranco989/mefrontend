import { Typography } from "@mui/material";
import MainLayout from "components/Layouts/MainLayout";
import Table from "components/Table";
import { PORTFOLIO_COLUMNS } from "components/UI/Portfolio/data";
import { Content, Heading, HoldingsHeading, Section } from "components/UI/Portfolio/styles";
import { useProfileOverview } from "hooks/useProfileOverview";
import { useWallet } from "hooks/useWallet";
import { ADDRESS_ZERO } from "web3/constants";
import { PortfolioSkeleton } from "components/UI/Portfolio/PortfolioSkeleton";
import { withAuth } from "hoc";
import { HeadMeta } from "components/HeadMetaData";

const Portfolio = () => {
  const { address } = useWallet();

  // FIXME: this axios query is hardcoded from heroku endpoint
  const { fetching: fetchingProfile, profileData } = useProfileOverview(0, address || ADDRESS_ZERO);

  return (
    <MainLayout>
      <HeadMeta />
      <Content>
        <Section>
          <Heading>{"Portfolio"}</Heading>
        </Section>
        {fetchingProfile ? (
          <Section>
            <HoldingsHeading>{"Your holdings"}</HoldingsHeading>
            <Table columns={PORTFOLIO_COLUMNS} rows={[]} />
            <PortfolioSkeleton />
          </Section>
        ) : profileData.holdings?.length ? (
          <Section>
            <HoldingsHeading>{"Your holdings"}</HoldingsHeading>
            <Table columns={PORTFOLIO_COLUMNS} rows={profileData.holdings} />
          </Section>
        ) : (
          <Typography variant="ui_text3">{"No holding history"}</Typography>
        )}
      </Content>
    </MainLayout>
  );
};

export default withAuth(Portfolio);
