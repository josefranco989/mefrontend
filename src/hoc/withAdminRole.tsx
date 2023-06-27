import React from "react";
import { useAuth } from "contexts/Auth";
import MainLayout from "components/Layouts/MainLayout";
import { IRole } from "utilities/types";

export const withAdminRole = (Component: React.FC) => {
  const Consumer: React.FC = props => {
    const { isConnected, loading, role } = useAuth();

    const isAdmin = role === IRole.ADMIN;

    if (loading) return <></>;

    if (!isConnected || !isAdmin)
      return (
        <MainLayout>
          <></>
        </MainLayout>
      );

    return <Component {...props} />;
  };
  return Consumer;
};
