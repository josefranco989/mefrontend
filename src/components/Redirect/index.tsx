import React, { useEffect } from "react";
import { useRouter } from "next/router";

interface RedirectProps {
  to: string;
}

export const Redirect: React.FC<RedirectProps> = ({ to }) => {
  const router = useRouter();

  useEffect(() => {
    router.push(to);
    // eslint-disable-next-line
  }, []);

  // TODO Decide if we want to render a loader here.
  return <></>;
};
