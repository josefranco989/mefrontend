import { Typography } from "@mui/material";
import MainLayout from "components/Layouts/MainLayout";
import Table from "components/Table";
import { PORTFOLIO_COLUMNS } from "components/UI/Portfolio/data";
import { Content, Heading, HoldingsHeading, Section } from "components/UI/Portfolio/styles";
import { useProfileOverview } from "hooks/useProfileOverview";
import { useWallet } from "hooks/useWallet";
import { parseIpfsImage } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";
import { PortfolioSkeleton } from "components/UI/Portfolio/PortfolioSkeleton";

const Portfolio = () => {
  const { address } = useWallet();

  // FIXME: this axios query is hardcoded from heroku endpoint
  const { fetching: fetchingProfile, profileData } = useProfileOverview(0, address || ADDRESS_ZERO);

  const holdings = profileData.holdings
    ?.map((holding: any) => {
      const imageSrc = parseIpfsImage(holding.user?.image?.original?.src || "") || "";
      return {
        ...holding,
        user: {
          ...holding?.user,
          image: imageSrc,
        },
      };
    })
    .filter((holding: any) => holding.amount !== "0");

  return (
    <MainLayout>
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
        ) : holdings?.length ? (
          <Section>
            <HoldingsHeading>{"Your holdings"}</HoldingsHeading>
            <Table columns={PORTFOLIO_COLUMNS} rows={holdings} />
          </Section>
        ) : (
          <Typography variant="ui_text3">{"No holding history"}</Typography>
        )}
      </Content>
    </MainLayout>
  );
};

export default Portfolio;
