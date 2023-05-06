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
import { DiscoverCardContentTopLeft } from "components/UI/Discover/DiscoverCardContentTopLeft";
import { DiscoverCardDescriptionText } from "components/UI/Discover/DiscoverCardDescriptionText";
import { DiscoverCardCategoryChip } from "components/UI/Discover/DiscoverCardCategoryChip";
// TestData
import meTokens from "../components/discoverPageTokens.json";
import MainLayout from "components/Layouts/MainLayout";
// Utils
import { ProfileLocation } from "Locations";
import Router from "next/router";
import { CARD_PROFILE_IMAGE_STYLES } from "components/UI/Discover/CardLayout/data";
// No SSR Experiment
import dynamic from "next/dynamic";

// Dinamic Components (with no SSR)
const DiscoverCardBanner = dynamic(() => import("../components/UI/Discover/DiscoverCardBanner"), {
  ssr: false,
});
const Avatar = dynamic(() => import("../components/Avatar/index"), {
  ssr: false,
});
const DiscoverCardContentTopRight = dynamic(
  () => import("../components/UI/Discover/DiscoverCardContentTopRight"),
  {
    ssr: false,
  },
);

const Discover = () => {
  console.log(meTokens);
  // Missing: Logic for query.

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
                {meTokens.map((token, index: number) => {
                  const {
                    id,
                    ownerAddress,
                    ownerName,
                    description,
                    tags,
                    metoken,
                    image,
                    background,
                  } = token;

                  const truncatedTags = tags?.filter((_: string, index: number) => index < 3);

                  // console.log(token);

                  return (
                    <article key={index}>
                      <DiscoverCards
                        key={`${id}-${index}`}
                        onClick={() => Router.push(ProfileLocation(ownerAddress))}
                      >
                        <DiscoverCardBanner background={background} index={index}>
                          <Avatar
                            address={ownerAddress}
                            height={78}
                            image={image?.original?.src || ""}
                            style={CARD_PROFILE_IMAGE_STYLES}
                            width={78}
                          />
                        </DiscoverCardBanner>

                        <DiscoverCardContent>
                          <DiscoverCardContentTop>
                            <DiscoverCardContentTopLeft
                              tokenCreator={ownerName}
                              tokenSymbol={metoken.symbol}
                            />
                            <DiscoverCardContentTopRight
                              // FIXME: Must use hook
                              tokenTVL={metoken.tvl.current}
                            />
                          </DiscoverCardContentTop>

                          <DiscoverCardDescriptionText descriptionText={description} />

                          <DiscoverCardCategoryChip categories={truncatedTags} />
                        </DiscoverCardContent>
                      </DiscoverCards>
                    </article>
                  );
                })}
              </DiscoverCardsBox>
            </section>
          </section>
        </DiscoverBox>
      </MainLayout>
    </>
  );
};

export default Discover;
