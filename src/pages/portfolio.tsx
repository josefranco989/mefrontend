import { Typography } from "@mui/material";
import MainLayout from "components/Layouts/MainLayout";
import Table from "components/Table";
import { PORTFOLIO_COLUMNS } from "components/UI/Portfolio/data";
import { Content, Heading, HoldingsHeading, Section } from "components/UI/Portfolio/styles";
import { usePortfolioHistory } from "hooks/usePortfolioHistory";
import { useProfileOverview } from "hooks/useProfileOverview";
import { useWallet } from "hooks/useWallet";
import { parseIpfsImage } from "utilities/helpers";
import { ADDRESS_ZERO } from "web3/constants";

const TIMEFRAMES = ["24HR", "1W", "1M", "1Y", "ALL"];

const Portfolio = () => {
  const { address } = useWallet();

  const { fetching: fetchingPortfolio, portfolioData } = usePortfolioHistory(
    0,
    address || ADDRESS_ZERO,
    TIMEFRAMES[0],
  );

  const { fetching: fetchingProfile, profileData } = useProfileOverview(0, address || ADDRESS_ZERO);

  return (
    <MainLayout>
      <Content>
        <Section>
          <Heading>{"Portfolio"}</Heading>
        </Section>

        {(fetchingPortfolio && !portfolioData.candles.length) || fetchingProfile ? (
          <>Loading...</>
        ) : (
          <>
            {portfolioData.candles.length ? (
              <>
                <Section>
                  <HoldingsHeading>{"Your holdings"}</HoldingsHeading>
                  {/* FIXME: Adapt table */}
                  {/* <Table columns={PORTFOLIO_COLUMNS} rows={holdings}  /> */}
                </Section>
              </>
            ) : (
              <>
                <Typography variant="ui_text3">{"No holding history"}</Typography>
              </>
            )}
          </>
        )}
      </Content>
    </MainLayout>
  );
};

export default Portfolio;
