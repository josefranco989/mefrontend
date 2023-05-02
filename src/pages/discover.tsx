import Head from "next/head";
import { Typography } from "@mui/material";
// DiscoverCards
// ... Containers
import {
  DiscoverBox,
  DiscoverBoxHeader,
  DiscoverCards,
  DiscoverCardsBox,
  DiscoverCardContent,
  DiscoverCardContentTop,
} from "components/UI/Discover/DiscoverCardsContainers";
// ... Components
import { DiscoverCardBanner, DiscoverCardAvatar } from "components/UI/Discover/DiscoverCardBanner";
import { DiscoverCardContentTopLeft } from "components/UI/Discover/DiscoverCardContentTopLeft";
import { DiscoverCardContentTopRight } from "components/UI/Discover/DiscoverCardContentTopRight";
import { DiscoverCardDescriptionText } from "components/UI/Discover/DiscoverCardDescriptionText";
import { DiscoverCardCategoryChip } from "components/UI/Discover/DiscoverCardCategoryChip";
// TestData
import meTokens from "../components/discoverPageTokens.json";
import MainLayout from "components/Layouts/MainLayout";

const Discover = () => {
  console.log(meTokens);
  return (
    <>
      <MainLayout>
        <DiscoverBox>
          <section>
            <header>
              <DiscoverBoxHeader>
                <section>
                  <Typography variant="text2">Discover tokenized builders & creators</Typography>
                </section>
                <br />
                <section>
                  <Typography variant="sm" sx={{ fontSize: "1em" }}>
                    Browse a list of builders & creators who have issued their own personal token.
                    Personal tokens can be used to pay builders & creators for their work, or to
                    gain special access to their inbox and calendar.
                  </Typography>
                </section>
              </DiscoverBoxHeader>
            </header>

            <section>
              <DiscoverCardsBox>
                {meTokens.map((item, i) => (
                  <article key={i}>
                    <DiscoverCards>
                      <DiscoverCardBanner cardBanner={item.cardBanner}>
                        <DiscoverCardAvatar cardAvatar={item.cardAvatar} />
                      </DiscoverCardBanner>
                      <DiscoverCardContent>
                        <DiscoverCardContentTop>
                          <DiscoverCardContentTopLeft
                            tokenCreator={item.tokenCreator}
                            tokenSymbol={item.tokenSymbol}
                          />
                          <DiscoverCardContentTopRight tokenTVL={item.tokenTVL} />
                        </DiscoverCardContentTop>

                        <DiscoverCardDescriptionText descriptionText={item.descriptionText} />

                        <DiscoverCardCategoryChip categories={item.categories} />
                      </DiscoverCardContent>
                    </DiscoverCards>
                  </article>
                ))}
              </DiscoverCardsBox>
            </section>
          </section>
        </DiscoverBox>
      </MainLayout>
    </>
  );
};

export default Discover;
