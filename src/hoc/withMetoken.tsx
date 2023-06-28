import React from "react";
import { useAuth } from "contexts/Auth";
import { IRole } from "utilities/types";
import { Redirect } from "components/Redirect";

export const withMetoken = (Component: React.FC) => {
  const Consumer: React.FC = props => {
    const { isConnected, loading, role } = useAuth();

    // Users with USER role have metokens.
    const hasMetoken = role === IRole.USER;

    if (loading) return <></>;

    if (!isConnected || !hasMetoken) return <Redirect to="/discover" />;

    return <Component {...props} />;
  };
  return Consumer;
};
