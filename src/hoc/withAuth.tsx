import React from "react";
import { useAuth } from "contexts/Auth";
import { Redirect } from "components/Redirect";

export const withAuth = (Component: React.FC) => {
  const AuthConsumer: React.FC = props => {
    const { isConnected, loading } = useAuth();

    console.log({ isConnected, loading });

    if (loading) return <></>;

    if (!isConnected) return <Redirect to="/discover" />;

    return <Component {...props} />;
  };
  return AuthConsumer;
};
