import { Box, BoxProps, Card, CardProps, Typography, TypographyProps } from "@mui/material";
import { styled } from "@mui/material/styles";
// DiscoverCards
import { DiscoverCards } from "components/UI/DiscoverCards";
import { DiscoverCardBanner, DiscoverCardAvatar } from "components/UI/Discover/DiscoverCardBanner";
import { DiscoverCardContentTopLeft } from "components/UI/Discover/DiscoverCardContentTopLeft";
import { DiscoverCardContentTopRight } from "components/UI/Discover/DiscoverCardContentTopRight";
import { DiscoverCardDescriptionText } from "components/UI/Discover/DiscoverCardDescriptionText";
import { DiscoverCardCategoryChip } from "components/UI/Discover/DiscoverCardCategoryChip";
import meTokens from "../components/discoverPageTokens.json";

const DiscoverBox = styled(Box)<BoxProps>(({ theme }) => ({
  marginLeft: 267,
  marginRight: 50,
  marginTop: 90,
}));

const DiscoverBoxHeader = styled("div")(({ theme }) => ({
  paddingInline: "0px",
  marginTop: "52px",
  width: "70%",
  marginBottom: "50px",
}));

const DiscoverCardsBox = styled(Box)<BoxProps>(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))",
  gridGap: "1rem",
}));

const DiscoverCardContent = styled("div")(({ theme }) => ({
  paddingInline: "16px",
  marginBlock: "56px 16px",
}));

const DiscoverCardContentTop = styled("div")(({ theme }) => ({
  alignItems: "flex-start",
  display: "flex",
  justifyContent: "space-between",
}));

const DiscoverCardCategoryText = styled(Typography)<TypographyProps>(({ theme }) => ({
  border: `1px solid ${theme.palette.glass300}`,
  borderRadius: "100px",
  color: theme.palette.glass600,
  padding: "10px 12px",
}));

export default function Discover() {
  console.log(meTokens);
  return (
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
                Personal tokens can be used to pay builders & creators for their work, or to gain
                special access to their inbox and calendar.
              </Typography>
            </section>
          </DiscoverBoxHeader>
        </header>

        <section>
          <DiscoverCardsBox>
            {meTokens.map((item, i) => (
              <article>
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
  );
}
