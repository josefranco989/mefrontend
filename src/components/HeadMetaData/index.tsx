import Head from "next/head";
import { useRouter } from "next/router";
import React, { FC } from "react";
import { SITE_TITLE } from "./constants";
import { IMetaData } from "./types";

interface HeadMetaProps extends IMetaData {}

export const HeadMeta: FC<HeadMetaProps> = props => {
  const {
    title = "meTokens | Discover your true value",
    description = "Create your own personal token on the Ethereum blockchain. Monetize your time, attention, and labor. Invest in the success of others. meTokens is open source.",
  } = props;
  const router = useRouter();
  const currentURL = `${process.env.NEXT_PUBLIC_FRONTEND_URL}${router?.asPath}`;

  return (
    <Head>
      {/* BEGIN META */}
      <meta charSet="UTF-8" />
      <meta name="robots" content="max-image-preview:large" />
      <meta name="subject" content={SITE_TITLE} />
      <meta name="robots" content="index,follow" />
      <title>{title}</title>
      <meta name="description" content={description}></meta>
      <meta name="googlebot" content="index,follow" />
      <meta name="referrer" content="no-referrer" />
      <meta key="viewport" name="viewport" content="initial-scale=1.0, width=device-width" />
      {/* END META */}

      {/* BEGIN OPENGRAPH */}
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentURL} />
      <meta property="og:image" content="https://www.metokens.com/banner.png" />
      <meta property="og:site_name" content={SITE_TITLE} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {/* END OPENGRAPH */}

      {/* BEGIN TWITTER */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content="meTokens" />
      <meta name="twitter:description" content="Discover your true value" />
      <meta name="twitter:image" content="https://www.metokens.com/metokens-logo.png" />
      {/* END TWITTER */}
    </Head>
  );
};

export * from "./constants";
export * from "./types";
